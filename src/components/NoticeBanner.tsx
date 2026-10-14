import { notice } from "@/content/notice";
import type { Locale } from "@/lib/site";

/** Height of the banner. Set on :root only while a notice is shown, so the fixed header and the page sit below it. */
const NOTICE_HEIGHT = "3.5rem";

/**
 * Optional notice above the header (cancelled class, holiday). Content comes
 * from src/content/notice.ts; `null` renders nothing and leaves --notice-h at 0.
 */
export function NoticeBanner({ locale }: { locale: Locale }) {
  if (!notice) return null;

  return (
    <>
      <style>{`:root{--notice-h:${NOTICE_HEIGHT}}`}</style>
      <div
        role="status"
        data-print-hide=""
        className="fixed inset-x-0 top-0 z-[55] flex h-[var(--notice-h)] items-center border-b border-rule bg-washi-2"
      >
        <p className="container-x line-clamp-2 font-ui text-base font-semibold leading-snug text-ink">{notice[locale]}</p>
      </div>
    </>
  );
}
