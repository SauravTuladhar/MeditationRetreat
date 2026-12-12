import { themeSettingsStore } from "@/lib/storage/collections";
import { buildThemeCssVars } from "@/lib/theme/cssVars";
import { getNavigation } from "@/lib/navigation";
import { getStrings } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const SITE_NAME = "Serene Mountain Sangha";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [theme, nav, strings] = await Promise.all([themeSettingsStore.read(), getNavigation(), getStrings()]);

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
      <SiteHeader items={nav.header} siteName={SITE_NAME} />
      <main id="main-content" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {children}
      </main>
      <SiteFooter items={nav.footer} siteName={SITE_NAME} footerNote={strings["footer.rights"]} />
    </>
  );
}
