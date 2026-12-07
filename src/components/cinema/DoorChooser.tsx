"use client";

import { useState, type CSSProperties } from "react";
import Photo from "@/components/cinema/Photo";
import TrackedLink from "@/components/cinema/TrackedLink";
import s from "./DoorChooser.module.css";

export type Door = {
  tone: "sssa" | "stats" | "platform" | "programme";
  who: string;
  where: string;
  line: string;
  cta: string;
  href: string;
  offer: string;
  photo: string;
};

/**
 * "Find your way in": the visitor picks who they are on the left and the
 * matching door fills the panel on the right. On phones every door shows as
 * its own card instead.
 */
export default function DoorChooser({ doors }: { doors: Door[] }) {
  const [active, setActive] = useState(0);
  const door = doors[active];

  return (
    <div className={s.chooser}>
      <ol className={s.list} role="tablist" aria-label="Who you are">
        {doors.map((d, i) => (
          <li key={d.where}>
            <button
              type="button"
              role="tab"
              aria-selected={i === active}
              data-tone={d.tone}
              className={s.option}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className={s.num}>0{i + 1}</span>
              <span className={s.who}>{d.who}</span>
              <span className={s.arrow} aria-hidden>→</span>
            </button>
          </li>
        ))}
      </ol>

      <div className={s.stage} role="tabpanel" aria-live="polite">
        {doors.map((d, i) => (
          <div key={d.where} className={s.photo} data-on={i === active || undefined} aria-hidden={i !== active}>
            <Photo src={d.photo} sizes="(min-width: 1024px) 640px, 100vw" scrim="bottom" />
          </div>
        ))}
        <div className={s.panel} data-tone={door.tone} style={{ ["--n" as string]: active } as CSSProperties}>
          <p className={s.panelWho}>{door.who}</p>
          <h3>{door.where}</h3>
          <p className={s.panelLine}>{door.line}</p>
          <TrackedLink href={door.href} eventOffer={door.offer} className={`k-btn k-btn--solid ${s.cta}`}>{door.cta}</TrackedLink>
        </div>
      </div>

      <div className={s.cards}>
        {doors.map((d) => (
          <TrackedLink key={d.where} href={d.href} eventOffer={d.offer} className={s.card} data-tone={d.tone}>
            <p className={s.panelWho}>{d.who}</p>
            <h3>{d.where}</h3>
            <p className={s.panelLine}>{d.line}</p>
            <span className={s.cardCta}>{d.cta} →</span>
          </TrackedLink>
        ))}
      </div>
    </div>
  );
}
