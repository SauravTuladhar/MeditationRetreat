import { hasSecureCredentialsConfigured } from "@/lib/auth/session";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

// Reading process.env alone gives Next.js no signal that this page
// depends on request-time state, so without this it gets statically
// prerendered ONCE at build time -- baking in whatever env vars existed
// during the build and ignoring the actual runtime configuration
// (verified: it showed a login form in a test where the real check
// should have blocked it). Forcing dynamic rendering makes every
// request re-evaluate hasSecureCredentialsConfigured() against the
// environment the server is actually running with right now.
export const dynamic = "force-dynamic";

// Server Component so the credential check runs before anything is sent
// to the browser -- in a production deployment still using the public
// example ADMIN_PASSWORD/SESSION_SECRET, we show setup instructions
// instead of a login form that could never safely succeed (see
// lib/auth/session.ts for why those example values can't be trusted).
export default function AdminLoginPage() {
  if (!hasSecureCredentialsConfigured()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4">
        <div className="w-full max-w-md space-y-3 rounded-card border border-amber-300 bg-amber-50 p-8 text-amber-900">
          <h1 className="text-xl font-semibold">Admin setup required</h1>
          <p className="text-sm">
            This deployment is still using the example <code>ADMIN_PASSWORD</code> and/or <code>SESSION_SECRET</code> values from{" "}
            <code>.env.example</code>. Those are public (visible to anyone who can read this project&apos;s source), so logging in is
            disabled until real values are set.
          </p>
          <p className="text-sm">
            An administrator needs to set both environment variables to real values in the hosting platform&apos;s project settings, then
            redeploy. See <code>docs/CLIENT_SETUP_AND_DEBUGGING.md</code> for details.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <AdminLoginForm />
    </div>
  );
}
