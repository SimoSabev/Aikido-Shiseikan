import { HomePage } from "./home/HomePage";
import { SchedulePage } from "./pages/SchedulePage";
import { CoursePage } from "./pages/CoursePage";
import { FreeTrainingPage } from "./pages/FreeTrainingPage";
import { NewsPage } from "./pages/NewsPage";
import { SponsorsPage } from "./pages/SponsorsPage";
import { MembersPage } from "./pages/MembersPage";
import { EventsPage } from "./pages/EventsPage";
import { SeminarsPage } from "./pages/SeminarsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { SenseiPage } from "./pages/SenseiPage";
import { ContactsPage } from "./pages/ContactsPage";
import { PostPage } from "./news/PostPage";
import { JsonLd } from "./JsonLd";
import type { Resolved } from "@/lib/routes";
import type { Locale } from "@/lib/site";

type Props = { locale: Locale; resolved: Resolved };

export function PageView({ locale, resolved }: Props) {
  if (resolved.type === "post") {
    return (
      <>
        <JsonLd locale={locale} kind="post" post={resolved.post} />
        <PostPage post={resolved.post} />
      </>
    );
  }

  const { page } = resolved;
  const body = (() => {
    switch (page.kind) {
      case "home":
        return <HomePage locale={locale} />;
      case "schedule":
        return <SchedulePage locale={locale} />;
      case "course":
        return <CoursePage locale={locale} />;
      case "free-training":
        return <FreeTrainingPage locale={locale} />;
      case "news":
        return <NewsPage locale={locale} />;
      case "category":
        return <NewsPage locale={locale} category={page.category} />;
      case "sponsors":
        return <SponsorsPage locale={locale} />;
      case "members":
        return <MembersPage locale={locale} />;
      case "events":
        return <EventsPage locale={locale} />;
      case "seminars":
        return <SeminarsPage locale={locale} />;
      case "privacy":
        return <PrivacyPage locale={locale} />;
      case "sensei":
        return <SenseiPage locale={locale} />;
      case "contacts":
        return <ContactsPage locale={locale} />;
    }
  })();

  return (
    <>
      <JsonLd locale={locale} kind={page.kind} path={page.path} />
      {body}
    </>
  );
}
