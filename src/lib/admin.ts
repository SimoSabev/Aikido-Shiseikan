/** The session-signing secret: 32 characters or more (`openssl rand -hex 32` gives 64). */
const MIN_SECRET_LENGTH = 32;

/**
 * Whether the content admin (/keystatic and /api/keystatic) exists in this build.
 *
 * - Development (`npm run dev`): always, in local mode (it edits the files in this folder).
 * - Production: only in GitHub mode with every secret set, so a deploy without them has no admin
 *   at all (both paths answer 404). Local mode has no sign-in, so it must never run in production.
 *   KEYSTATIC_SECRET must be at least MIN_SECRET_LENGTH characters.
 *
 * The variable names are listed in docs/ADMIN.md.
 */
export function adminEnabled(): boolean {
  if (process.env.NODE_ENV === "development") return true;
  return (
    process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github" &&
    Boolean(
      process.env.NEXT_PUBLIC_KEYSTATIC_REPO &&
        process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG &&
        process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
        process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
    ) &&
    (process.env.KEYSTATIC_SECRET ?? "").length >= MIN_SECRET_LENGTH
  );
}

/** Hosts the local admin answers on in development ([::1] is how the Host header writes IPv6). */
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * The admin for one request, by its Host header. In development the local admin has no sign-in,
 * so it answers only on this machine's own names: `npm run dev` binds 127.0.0.1, and this also
 * refuses a page on another site that points its own name at 127.0.0.1 (DNS rebinding).
 * Production has the GitHub sign-in, so there it is adminEnabled() alone.
 */
export function adminEnabledFor(host: string | null): boolean {
  if (!adminEnabled()) return false;
  if (process.env.NODE_ENV !== "development") return true;
  const name = (host ?? "").toLowerCase().replace(/:\d+$/, "");
  return LOCAL_HOSTS.has(name);
}
