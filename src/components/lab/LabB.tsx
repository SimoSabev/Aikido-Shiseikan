import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CalendarCheck, MapPin, PaperPlaneTilt, PhoneCall } from "@phosphor-icons/react/dist/ssr";
import { BookingForm } from "@/components/booking/BookingForm";
import { NextClasses } from "@/components/schedule/NextClasses";
import { classKinds, kindOf, slotsForDay, weekdays } from "@/content/schedule";
import { photos } from "@/content/photos";
import { dojo } from "@/lib/site";
import { LabMenu } from "./LabMenu";
import { Lockup, PhoneLink, bookHref, d, facts, hoursByDay, nav } from "./lab-shared";

/**
 * Direction B, "Татами" (the mat). The bright white mat and the blue of the logo's wave: a wide
 * photograph across the top, a white mat-like panel laid over its lower edge with the offer and
 * this week's classes, a colour-keyed week grid. Unbounded used light and large, Onest for text.
 */
export function LabB() {
  const photo = photos["hero-throw-bw-1"];
  return (
    <div className="dir dir-b">
      <header className="lab-bar b-bar">
        <div className="b-wrap lab-bar-in">
          <Lockup height={40} />
          <nav aria-label="Основна навигация" className="lab-nav b-nav">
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
        <section className="b-hero">
          <div className="b-photo">
            <Image
              src={photo.src}
              alt="Хвърляне в айкидо пред калиграфията „Айкидо“ в залата на доджото"
              fill
              priority
              fetchPriority="high"
              quality={78}
              sizes="100vw"
            />
          </div>
          <div className="b-wrap">
            <div className="b-mat">
              <div className="b-mat-main">
                <h1 className="b-h1">
                  {["Айкидо за деца", "и възрастни във Варна"].map((line, i) => (
                    <span key={line} className="mask">
                      <span className="mask-line" style={{ "--i": i } as CSSProperties}>
                        {line}
                      </span>
                    </span>
                  ))}
                </h1>
                <p className="b-offer hero-up" style={{ "--d": "0.6s" } as CSSProperties}>
                  {facts.free}
                </p>
                <p className="b-sub hero-up" style={{ "--d": "0.7s" } as CSSProperties}>
                  {facts.dojo}. Главен инструктор {facts.sensei}, {facts.rank}.
                </p>
                <div className="b-actions hero-up" style={{ "--d": "0.8s" } as CSSProperties}>
                  <Link href="#zapishi-se" className="btn btn-lg" data-hero-cta="">
                    {d.cta.freeClass}
                  </Link>
                  <PhoneLink className="b-phone" />
                </div>
              </div>
              <div className="b-mat-side hero-up" style={{ "--d": "0.9s" } as CSSProperties}>
                <p className="b-side-title">Тази седмица</p>
                <NextClasses locale="bg" />
              </div>
            </div>
          </div>
        </section>

        <section id="programa" className="b-week" aria-labelledby="b-week-title">
          <div className="b-wrap">
            <h2 id="b-week-title" className="b-h2">
              Програма
            </h2>
            <ul className="b-legend" aria-label="Видове тренировки">
              {classKinds.map((k) => (
                <li key={k} data-kind={k}>
                  <span aria-hidden className="kind-chip" />
                  {d.kinds[k].label}
                </li>
              ))}
            </ul>
            <ol className="b-grid">
              {weekdays.map((day) => {
                const slots = slotsForDay(day);
                return (
                  <li key={day} className="b-col">
                    <p className="b-day">
                      <span className="b-day-long">{d.days[day]}</span>
                      <span className="b-day-short" aria-hidden>
                        {d.daysShort[day]}
                      </span>
                    </p>
                    {slots.length === 0 ? (
                      <p className="b-rest">{d.rest}</p>
                    ) : (
                      <ul className="b-blocks">
                        {slots.map((slot) => (
                          <li key={slot.start}>
                            <Link href={bookHref(slot)} className="b-block" data-kind={kindOf(slot)}>
                              <time className="b-time">
                                {slot.start}
                                <span className="b-end"> до {slot.end}</span>
                              </time>
                              <span className="b-kind">{d.kinds[kindOf(slot)].label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="zapishi-se" className="b-book" aria-labelledby="b-book-title">
          <div className="b-wrap b-book-grid">
            <div>
              <h2 id="b-book-title" className="b-h2">
                Безплатна първа тренировка
              </h2>
              <ul className="b-steps">
                <li>
                  <PaperPlaneTilt size={28} weight="light" aria-hidden />
                  <span>Изпращате име, телефон и възраст. Отнема минута.</span>
                </li>
                <li>
                  <PhoneCall size={28} weight="light" aria-hidden />
                  <span>Обаждаме се, за да изберем ден и група.</span>
                </li>
                <li>
                  <CalendarCheck size={28} weight="light" aria-hidden />
                  <span>{facts.terms}</span>
                </li>
              </ul>
            </div>
            <div className="b-form-panel">
              <BookingForm locale="bg" kind="free-training" />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="b-foot">
        <div className="b-wrap b-foot-grid">
          <div>
            <Lockup height={38} />
            <p className="b-foot-note">Част от {facts.awa}.</p>
          </div>
          <div>
            <p className="b-foot-h">Залата</p>
            <address>
              {facts.address}, {facts.city}
            </address>
            <a href={dojo.mapsUrl} className="b-link" target="_blank" rel="noopener noreferrer">
              <MapPin size={18} weight="light" aria-hidden /> Упътване
            </a>
          </div>
          <div>
            <p className="b-foot-h">Часове</p>
            <dl className="b-hours">
              {hoursByDay().map((h) => (
                <div key={h.day}>
                  <dt>{h.label}</dt>
                  <dd>{h.times}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="b-foot-h">Връзка</p>
            <PhoneLink className="b-link" />
            <a href={`mailto:${dojo.email}`} className="b-link break-all">
              {dojo.email}
            </a>
            <ul className="b-foot-links">
              {[...nav.slice(0, 3), { href: "/спонсори", label: "Спонсори" }, { href: "/privacy-policy", label: d.footer.privacy }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
