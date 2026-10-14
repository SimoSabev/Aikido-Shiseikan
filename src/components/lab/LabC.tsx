import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import { BookingForm } from "@/components/booking/BookingForm";
import { NextClasses } from "@/components/schedule/NextClasses";
import { classKinds, kindOf, restDays, slotsForDay, weekdays } from "@/content/schedule";
import { photos } from "@/content/photos";
import { dojo } from "@/lib/site";
import { LabMenu } from "./LabMenu";
import { Lockup, PhoneLink, bookHref, d, facts, hoursByDay, nav } from "./lab-shared";

/**
 * Direction C, "Поклон" (the bow line). Documentary and people-first: a full-width headline that
 * names the teacher, one row with the offer, the button and the credentials, then our photograph
 * of a long line of students in seiza opening like a sliding door. One grotesk (Golos Text), a
 * strict grid, ink and one ink-blue.
 */
export function LabC() {
  const photo = photos["seminar-seiza-bw"];
  return (
    <div className="dir dir-c">
      <header className="lab-bar c-bar">
        <div className="c-wrap lab-bar-in">
          <Lockup height={40} />
          <nav aria-label="Основна навигация" className="lab-nav c-nav">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="lab-bar-end">
            <Link href="/en" lang="en" className="lab-lang">
              EN
            </Link>
            <Link href="/free-training" className="btn lab-bar-cta">
              {d.cta.freeClass}
            </Link>
            <LabMenu items={nav} cta={d.cta.freeClass} phone={dojo.phone} phoneHref={dojo.phoneHref} />
          </div>
        </div>
      </header>

      <main>
        <section className="c-hero">
          <div className="c-wrap">
            <p className="c-kicker hero-in" style={{ "--d": "0.1s" } as CSSProperties}>
              {facts.dojo}
            </p>
            <h1 className="c-h1">
              {["Айкидо във Варна,", "при Сенсей Тодор Гетов."].map((line, i) => (
                <span key={line} className="mask">
                  <span className="mask-line" style={{ "--i": i } as CSSProperties}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <div className="c-row">
              <div className="c-offer hero-up" style={{ "--d": "0.6s" } as CSSProperties}>
                <p className="c-offer-main">{facts.free}</p>
                <p className="c-offer-sub">{facts.terms}</p>
              </div>
              <div className="c-actions hero-up" style={{ "--d": "0.7s" } as CSSProperties}>
                <Link href="#zapishi-se" className="btn btn-lg" data-hero-cta="">
                  {d.cta.freeClass}
                </Link>
                <p className="c-call">
                  или се обадете на <PhoneLink className="c-link" />
                </p>
              </div>
              <p className="c-cred hero-up" style={{ "--d": "0.8s" } as CSSProperties}>
                {facts.rank}. {facts.since} Доджото е част от {facts.awa}, водена от {facts.sato}.
              </p>
            </div>
          </div>
          <figure className="c-door">
            <Image
              src={photo.src}
              alt="Дълга редица практикуващи в сейза на татамито по време на семинар"
              fill
              priority
              fetchPriority="high"
              quality={78}
              sizes="100vw"
            />
          </figure>
        </section>

        <section className="c-next" aria-labelledby="c-next-title">
          <div className="c-wrap c-next-grid">
            <h2 id="c-next-title" className="c-h3">
              Най-близки тренировки
            </h2>
            <NextClasses locale="bg" className="c-next-rows" />
          </div>
        </section>

        <section id="programa" className="c-week" aria-labelledby="c-week-title">
          <div className="c-wrap">
            <h2 id="c-week-title" className="c-h2">
              Седмицата в доджото
            </h2>
            <ol className="c-agenda">
              {weekdays.map((day) => {
                const slots = slotsForDay(day);
                return (
                  <li key={day} className={`c-day-row ${restDays.includes(day) ? "is-rest" : ""}`}>
                    <p className="c-day">{d.days[day]}</p>
                    {slots.length === 0 ? (
                      <p className="c-rest">{d.rest}</p>
                    ) : (
                      <ul className="c-slots">
                        {slots.map((slot) => (
                          <li key={slot.start}>
                            <Link href={bookHref(slot)} className="c-slot" data-kind={kindOf(slot)}>
                              <span aria-hidden className="kind-square" />
                              <time className="c-time">
                                {slot.start} до {slot.end}
                              </time>
                              <span className="c-kind">{d.kinds[kindOf(slot)].label}</span>
                              <span className="c-slot-cta">
                                Запази този час <ArrowRight size={16} weight="light" aria-hidden />
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ol>
            <ul className="c-legend" aria-label="Видове тренировки">
              {classKinds.map((k) => (
                <li key={k} data-kind={k}>
                  <span aria-hidden className="kind-square" />
                  {d.kinds[k].label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="zapishi-se" className="c-book" aria-labelledby="c-book-title">
          <div className="c-wrap c-book-col">
            <h2 id="c-book-title" className="c-h2">
              Запишете се за безплатна тренировка
            </h2>
            <p className="c-book-lead">Изпращате име, телефон и възраст. Обаждаме се, за да изберем ден и група.</p>
            <BookingForm locale="bg" kind="free-training" />
          </div>
        </section>
      </main>

      <footer id="contact" className="c-foot">
        <div className="c-wrap">
          <p className="c-foot-address">
            {facts.address}, {facts.city}
          </p>
          <div className="c-foot-grid">
            <div>
              <Lockup height={38} />
            </div>
            <div>
              <p className="c-foot-h">Връзка</p>
              <PhoneLink className="c-link" />
              <a href={`mailto:${dojo.email}`} className="c-link break-all">
                {dojo.email}
              </a>
              <a href={dojo.mapsUrl} className="c-link" target="_blank" rel="noopener noreferrer">
                <MapPin size={18} weight="light" aria-hidden /> Упътване
              </a>
            </div>
            <div>
              <p className="c-foot-h">Тренировки</p>
              <dl className="c-hours">
                {hoursByDay().map((h) => (
                  <div key={h.day}>
                    <dt>{h.label}</dt>
                    <dd>{h.times}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="c-foot-h">Сайт</p>
              <ul className="c-foot-links">
                {[...nav.slice(0, 3), { href: "/спонсори", label: "Спонсори" }, { href: "/privacy-policy", label: d.footer.privacy }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="c-foot-base">
            Част от {facts.awa} ({facts.sato}). © 2026 Aikidoshiseikan
          </p>
        </div>
      </footer>
    </div>
  );
}
