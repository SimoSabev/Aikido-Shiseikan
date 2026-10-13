import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import type { Post } from "@/lib/posts";
import { formatDate, summary } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = {
  /** Locale of the page around the list (posts themselves are always Bulgarian). */
  locale: Locale;
  posts: Post[];
  /** Print "Публикувано" before the date (seminar lists, where a title also holds event dates). */
  isDateLabelled?: boolean;
  /** First post larger than the rest. */
  hasFeatured?: boolean;
};

/** Cover, or the dojo mark on a pale plate when a post has no picture (alt is empty: the title follows). */
function Cover({ post, sizes }: { post: Post; sizes: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-m)] bg-washi-2">
      {post.cover ? (
        <Image
          src={post.cover}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="grid h-full place-items-center">
          <Image src="/media/brand/mark.png" alt="" width={96} height={94} className="w-20 opacity-60" />
        </div>
      )}
    </div>
  );
}

function Meta({ post, isDateLabelled }: { post: Post; isDateLabelled: boolean }) {
  const d = t("bg");
  return (
    <p className="flex flex-wrap items-center gap-x-4 text-sm text-ink-faint">
      <time dateTime={post.published}>
        {isDateLabelled && `${d.news.published}: `}
        {formatDate(post.published, "bg")}
      </time>
      <span>{d.news.minutes(post.minutesToRead)}</span>
    </p>
  );
}

/** A clear empty state: says what is missing and where to go next. */
function Empty({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <div className="max-w-[60ch] border-t border-ink/25 pt-6">
      <p className="text-lead">{d.news.empty}</p>
      <p className="mt-3 text-ink-soft">
        {locale === "bg" ? "Програмата и телефонът ни са винаги тук:" : "The schedule and our phone are always here:"}{" "}
        <a href={dojo.phoneHref} className="inline-block py-2 font-semibold text-ai underline underline-offset-4">
          {dojo.phone}
        </a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href={localePath(locale, "/новини")} className={buttonClass("ghost")}>
          {d.cta.allNews}
        </Link>
        <Link href={localePath(locale, "/програма")} className={buttonClass("ghost")}>
          {d.cta.seeSchedule}
        </Link>
      </div>
    </div>
  );
}

/**
 * Posts as ruled rows, not a card grid. Posts exist only in Bulgarian, so the
 * list is marked lang="bg" and always links to the BG URLs.
 */
export function NewsList({ locale, posts, isDateLabelled = false, hasFeatured = false }: Props) {
  if (posts.length === 0) return <Empty locale={locale} />;

  const first = hasFeatured ? posts[0] : undefined;
  const rows = hasFeatured ? posts.slice(1) : posts;

  return (
    <div lang="bg">
      {first && (
        <Link href={`/post/${first.slug}`} prefetch={false} className="group grid gap-6 border-t border-ink/25 pt-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Cover post={first} sizes="(min-width: 1320px) 700px, (min-width: 1024px) 56vw, 100vw" />
          </div>
          <div className="lg:col-span-5 lg:self-center">
            <Meta post={first} isDateLabelled={isDateLabelled} />
            <h2 className="mt-3 font-display text-[clamp(1.35rem,1.05rem+1.1vw,2rem)] font-medium leading-[1.15] tracking-[-0.02em] text-balance transition-colors group-hover:text-ai">
              {first.title}
            </h2>
            <p className="mt-4 text-ink-soft">{summary(first, 200)}</p>
          </div>
        </Link>
      )}

      <RevealGroup className={first ? "mt-14" : ""}>
        {rows.map((post) => (
          <RevealItem key={post.id} className="border-t border-ink/15 first:border-ink/25">
            <Link href={`/post/${post.slug}`} prefetch={false} className="group grid gap-4 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8 md:grid-cols-[14rem_1fr]">
              <Cover post={post} sizes="(min-width: 768px) 224px, (min-width: 640px) 176px, 100vw" />
              <div>
                <Meta post={post} isDateLabelled={isDateLabelled} />
                <h2 className="mt-2 max-w-[40ch] text-h3 transition-colors group-hover:text-ai">{post.title}</h2>
                <p className="mt-2 line-clamp-2 max-w-[62ch] text-ink-soft">{summary(post, 170)}</p>
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
