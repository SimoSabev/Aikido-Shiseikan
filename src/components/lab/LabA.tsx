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
 * Direction A, "Свитък" (the hanging scroll). Our own photograph has the 合氣道 scroll above the
 * throw; the hero hangs it as a tall plate at the right that unrolls from the top, beside a calm
 * printed page with a large serif headline. Literata for reading, Onest for the interface.
 */
export function LabA() {
  const photo = photos["throw-bw-7"];
  return (
    <div className="dir dir-a">
      <header className="lab-bar a-bar">
        <div className="a-wrap lab-bar-in">
          <Lockup height={42} />
          <nav aria-label="Основна навигация" className="lab-nav a-nav">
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
        <section className="a-hero">
          <div className="a-wrap a-hero-grid">
            <div className="a-hero-text">
              <p className="a-kicker hero-in" style={{ "--d": "0.15s" } as CSSProperties}>
                {facts.dojo}, {facts.city}
              </p>
              <h1 className="a-h1">
                {["Традиционно айкидо", "във Варна."].map((line, i) => (
                  <span key={line} className="mask">
                    <span className="mask-line" style={{ "--i": i } as CSSProperties}>
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="a-offer hero-up" style={{ "--d": "0.62s" } as CSSProperties}>
                {facts.free}
              </p>
              <p className="a-cred hero-up" style={{ "--d": "0.72s" } as CSSProperties}>
                Главен инструктор е {facts.sensei}, {facts.rank}. Доджото е част от {facts.awa}.
              </p>
              <div className="a-actions hero-up" style={{ "--d": "0.82s" } as CSSProperties}>
                <Link href="#zapishi-se" className="btn btn-lg" data-hero-cta="">
                  {d.cta.freeClass}
                </Link>
                <Link href="#programa" className="a-textlink">
                  {d.cta.seeSchedule}
                  <ArrowRight size={18} weight="light" aria-hidden />
                </Link>
              </div>
              <div className="a-next hero-up" style={{ "--d": "0.95s" } as CSSProperties}>
                <p className="a-next-label">Най-близки тренировки</p>
                <NextClasses locale="bg" />
              </div>
            </div>
            <figure className="a-scroll">
              <div className="a-scroll-img">
                <Image
                  src={photo.src}
                  alt="Хвърляне в айкидо под свитъка с калиграфията „Айкидо“ в залата на доджото"
                  width={photo.width}
                  height={photo.height}
                  priority
                  fetchPriority="high"
                  quality={78}
                  sizes="(min-width: 1024px) 34vw, 100vw"
                />
              </div>
            </figure>
          </div>
        </section>

        <section id="programa" className="a-week" aria-labelledby="a-week-title">
          <div className="a-wrap">
            <h2 id="a-week-title" className="a-h2">
              Седмична програма
            </h2>
            <p className="a-lead">Изберете час и формулярът се попълва сам.</p>
            <ol className="a-table">
              {weekdays.map((day) => {
                const slots = slotsForDay(day);
                return (
                  <li key={day} className="a-row">
                    <p className={`a-day ${restDays.includes(day) ? "is-rest" : ""}`}>{d.days[day]}</p>
                    {slots.length === 0 ? (
                      <p className="a-rest">{d.rest}</p>
                    ) : (
                      <ul className="a-entries">
                        {slots.map((slot) => (
                          <li key={slot.start}>
                            <Link href={bookHref(slot)} className="a-entry" data-kind={kindOf(slot)}>
                              <span aria-hidden className="kind-bar" />
                              <time className="a-time">{slot.start}</time>
                              <span className="a-entry-text">
                                <span className="a-entry-kind">{d.kinds[kindOf(slot)].label}</span>
                                <span className="a-entry-end">до {slot.end}</span>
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
            <ul className="a-legend" aria-label="Видове тренировки">
              {classKinds.map((k) => (
                <li key={k} data-kind={k}>
                  <span aria-hidden className="kind-bar" />
                  {d.kinds[k].label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="zapishi-se" className="a-book" aria-labelledby="a-book-title">
          <div className="a-wrap a-book-grid">
            <div>
              <h2 id="a-book-title" className="a-h2">
                Запишете се за първата си тренировка
              </h2>
              <ol className="a-steps">
                <li>Изпращате име, телефон и възраст.</li>
                <li>Обаждаме се, за да изберем ден и група.</li>
                <li>Идвате в удобни спортни дрехи. Първата тренировка е безплатна.</li>
              </ol>
              <p className="a-phone-note">
                Телефонът на доджото е на {facts.sensei}: <PhoneLink className="a-link" />
              </p>
            </div>
            <BookingForm locale="bg" kind="free-training" />
          </div>
        </section>
      </main>

      <footer id="contact" className="a-foot">
        <div className="a-wrap a-foot-grid">
          <div className="a-foot-brand">
            <Lockup height={40} />
            <p>{facts.noCompetition}</p>
          </div>
          <div>
            <p className="a-foot-h">Адрес</p>
            <address>
              {facts.address}
              <br />
              {facts.city}
            </address>
            <a href={dojo.mapsUrl} className="a-link a-map" target="_blank" rel="noopener noreferrer">
              <MapPin size={18} weight="light" aria-hidden />
              Упътване в Google Maps
            </a>
          </div>
          <div>
            <p className="a-foot-h">Тренировки</p>
            <dl className="a-hours">
              {hoursByDay().map((h) => (
                <div key={h.day}>
                  <dt>{h.label}</dt>
                  <dd>{h.times}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="a-foot-h">Връзка</p>
            <p>
              <PhoneLink className="a-link" />
            </p>
            <p>
              <a href={`mailto:${dojo.email}`} className="a-link break-all">
                {dojo.email}
              </a>
            </p>
            <ul className="a-foot-links">
              {[...nav.slice(0, 3), { href: "/спонсори", label: "Спонсори" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="a-wrap a-foot-base">
          <p>
            Шисейкан Айкидо Доджо е част от {facts.awa} ({facts.sato}).
          </p>
          <p>
            © 2026 Aikidoshiseikan · <Link href="/privacy-policy">{d.footer.privacy}</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
