import { NewsRows } from "./NewsRows";
import { TextLink } from "@/components/TextLink";
import { linkClass } from "@/components/ui";
import type { Post } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = {
  /** Locale of the page around the list (posts themselves are always Bulgarian). */
  locale: Locale;
  posts: Post[];
  /** Print "Публикувано" before the date (seminar lists, where a title also holds event dates). */
  isDateLabelled?: boolean;
};

/** A clear empty state: says what is missing and where to go next. */
function Empty({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <div className="max-w-[60ch] border-t border-sumi pt-6">
      <p className="text-lead">{d.news.empty}</p>
      <p className="mt-3 text-ink-soft">
        {locale === "bg" ? "Програмата и телефонът ни са винаги тук:" : "The schedule and our phone are always here:"}{" "}
        <a href={dojo.phoneHref} className={linkClass}>
          {dojo.phone}
        </a>
      </p>
      <div className="mt-4 flex flex-wrap gap-x-8">
        <TextLink href={localePath(locale, "/новини")}>{d.cta.allNews}</TextLink>
        <TextLink href={localePath(locale, "/програма")}>{d.cta.seeSchedule}</TextLink>
      </div>
    </div>
  );
}

/** The full news list (two lines of excerpt) or its empty state. */
export function NewsList({ locale, posts, isDateLabelled = false }: Props) {
  if (posts.length === 0) return <Empty locale={locale} />;
  return <NewsRows locale={locale} posts={posts} isDateLabelled={isDateLabelled} excerptLines={2} headingAs="h2" />;
}
