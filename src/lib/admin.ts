/**
 * Whether the content admin (/keystatic and /api/keystatic) exists in this build.
 *
 * - Development (`npm run dev`): always, in local mode (it edits the files in this folder).
 * - Production: only in GitHub mode with every secret set, so a deploy without them has no admin
 *   at all (both paths answer 404). Local mode has no sign-in, so it must never run in production.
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
        process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
        process.env.KEYSTATIC_SECRET,
    )
  );
}
