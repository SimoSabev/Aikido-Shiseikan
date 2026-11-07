"use client";

import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { ClassKind, ClassSlot } from "@/content/schedule";
import { kindOf, schedule, slotById, slotId } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { weekCopy } from "@/content/week";
import { dayName } from "@/lib/schedule-text";
import { bookingCopy } from "./booking-copy";

/** The order in which a visitor thinks about it: children first, then adults, then the shared Sunday class. */
const GROUPS: readonly ClassKind[] = ["kids", "adults", "morning", "mixed"];
const KIND_COLOUR: Record<ClassKind, string> = { kids: "var(--k-kids)", adults: "var(--k-ad)", morning: "var(--k-mo)", mixed: "var(--k-mx)" };

export function readGroupParam(value: string | null): ClassKind | "" {
  return GROUPS.find((k) => k === value) ?? "";
}

type Props = {
  locale: Locale;
  idPrefix: string;
  /** the class from ?slot=, if it is one of ours */
  fromSlot?: ClassSlot;
  /** the group from ?group= */
  fromGroup: ClassKind | "";
};

/**
 * The two optional choices, class first: each class already names its day, hour and group, so a
 * chosen class makes the group select redundant. Once a class is chosen the group select gives its
 * place to one row in the kind's colour ("Избран час: ..., деца") with a button that removes the
 * class and returns the focus to the class list. Nothing above the class select moves, so the phone
 * picker closes onto the same spot. The hidden group select still carries the class's kind; without
 * the script both selects stay visible and post as they are.
 */
export function ClassPicker({ locale, idPrefix, fromSlot, fromGroup }: Props) {
  const c = bookingCopy[locale];
  const kinds = weekCopy[locale].kinds;
  const slotRef = useRef<HTMLSelectElement>(null);
  const [slot, setSlot] = useState(fromSlot ? slotId(fromSlot) : "");
  const [group, setGroup] = useState<string>(fromSlot ? kindOf(fromSlot) : fromGroup);

  const chosen = slotById(slot);
  const label = (s: ClassSlot) => `${dayName(locale, s.day)} ${s.start}, ${kinds[kindOf(s)]}`;
  const chosenText = chosen ? `${c.chosen} ${label(chosen)}` : "";
  const chipStyle = { "--kc": chosen ? KIND_COLOUR[kindOf(chosen)] : undefined } as CSSProperties;

  const pickSlot = (value: string) => {
    setSlot(value);
    const next = slotById(value);
    if (next) setGroup(kindOf(next));
  };
  const remove = () => {
    setSlot("");
    slotRef.current?.focus();
  };

  return (
    <>
      <div className="field w">
        <label htmlFor={`${idPrefix}-slot`}>
          {c.slotLabel} <span className="opt">{c.optional}</span>
        </label>
        <select ref={slotRef} id={`${idPrefix}-slot`} name="slot" value={slot} onChange={(e) => pickSlot(e.currentTarget.value)}>
          <option value="">{c.noPreference}</option>
          {schedule.map((s) => (
            <option key={slotId(s)} value={slotId(s)}>
              {label(s)}
            </option>
          ))}
        </select>
      </div>
      <div className="field w" hidden={Boolean(chosen)}>
        <label htmlFor={`${idPrefix}-group`}>
          {c.groupLabel} <span className="opt">{c.optional}</span>
        </label>
        <select id={`${idPrefix}-group`} name="group" value={group} onChange={(e) => setGroup(e.currentTarget.value)}>
          <option value="">{c.noPreference}</option>
          {GROUPS.map((k) => (
            <option key={k} value={k}>
              {kinds[k]}
            </option>
          ))}
        </select>
      </div>
      {/* The live region stays in the page, outside the hidden row, so a change is announced; the
          row's own line is the same text, hidden from screen readers so it is read once. */}
      <p className="sr" aria-live="polite">
        {chosenText}
      </p>
      <div className="chosen" style={chipStyle} hidden={!chosen}>
        <p aria-hidden="true">{chosenText}</p>
        <button type="button" onClick={remove}>
          {c.clear}
        </button>
      </div>
    </>
  );
}
