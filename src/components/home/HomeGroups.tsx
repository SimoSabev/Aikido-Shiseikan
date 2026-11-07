import Link from "next/link";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { GroupsSection } from "../v25/Groups";
import { Icon } from "../v25/Icon";

/** The groups on the landing: each card links to the groups on the schedule page. */
export function HomeGroups({ locale }: { locale: Locale }) {
  const c = landingCopy[locale];
  return (
    <GroupsSection
      locale={locale}
      extraRows={1}
      cardEnd={(group) => (
        <Link className="ln" href={`${localePath(locale, "/програма")}#grupi`}>
          {c.groupsLink}
          <span className="sr">{group.linkSr}</span>
          <Icon name="arrow" />
        </Link>
      )}
    />
  );
}
