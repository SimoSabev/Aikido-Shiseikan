import { notice } from "@/content/notice";
import type { Locale } from "@/lib/site";

/**
 * Optional notice above the header (cancelled class, holiday). Content comes from
 * src/content/notice.ts; `null` renders nothing. It scrolls away; the sticky header stays.
 */
export function NoticeBanner({ locale }: { locale: Locale }) {
  if (!notice) return null;
  return (
    <p role="status" className="notice" data-print-hide="">
      {notice[locale]}
    </p>
  );
}
