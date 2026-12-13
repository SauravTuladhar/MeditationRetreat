import { themeSettingsStore, siteIdentityStore } from "@/lib/storage/collections";
import { buildThemeCssVars } from "@/lib/theme/cssVars";
import { getNavigation } from "@/lib/navigation";
import { getStrings } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BackToTopButton from "@/components/BackToTopButton";

// Every public page reads its content from the JSON storage layer via a
// plain async function call (no cookies()/headers()/searchParams), which
// gives Next.js no signal that the page depends on request-time state --
// so without this, pages get statically prerendered ONCE at build time
// and keep serving that frozen snapshot forever after, ignoring any
// admin edit made after the build (verified: confirmed via `next build`
// that Home/Teachers/About/Gallery/Contact/Donations were all marked
// "○ Static"). Forcing dynamic rendering here cascades to every route
// under this layout, so admin changes show up on the very next request.
export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [theme, nav, strings, identity] = await Promise.all([
    themeSettingsStore.read(),
    getNavigation(),
    getStrings(),
    siteIdentityStore.read(),
  ]);

  return (
    <>
      {/* One saved theme change (admin/theme) regenerates these CSS custom
          properties on next request; every Tailwind utility (bg-primary,
          text-on-primary, ...) resolves through them, so no rebuild step
          is needed for a brand-color change to take effect. */}
      <style dangerouslySetInnerHTML={{ __html: buildThemeCssVars(theme) }} />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader items={nav.header} siteName={identity.name} logoUrl={identity.logoUrl} />
      <main id="main-content" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {children}
      </main>
      <SiteFooter items={nav.footer} siteName={identity.name} footerNote={strings["footer.rights"]} />
      <BackToTopButton />
    </>
  );
}
