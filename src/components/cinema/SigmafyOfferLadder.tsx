"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import TrackedLink from "@/components/cinema/TrackedLink";
import s from "./SigmafyOfferLadder.module.css";

/*
 * Sigmafy pricing (design E, agreed 2 December 2026): we build the whole
 * system around the business. Two prices, Statistics only and the Platform,
 * each on a draggable scale, with Guided Deployment (coaching) priced by
 * sales. The Platform is self-paced with every course for everyone in the
 * band, priced by named people at a time, and kept separate from the
 * trainer-led deployment tiers. Prices move into lib/pricing.ts once signed off.
 */

const rand = (n: number) => `R${Math.round(n).toLocaleString("en-US")}`;

type StatsStop = { label: string; short: string; rate: number };
const STATS: StatsStop[] = [
  { label: "1–4", short: "1–4", rate: 790 },
  { label: "5–19", short: "5", rate: 590 },
  { label: "20–49", short: "20", rate: 450 },
  { label: "50–99", short: "50", rate: 350 },
  { label: "100 or more", short: "100+", rate: 250 },
];

/** List price a person a year, the anchor for the Platform's discount (about a Green Belt). */
const LIST = 20_000;

/** Platform prices are agreed per person per year and shown per person per month. */
const perMonth = (perYear: number) => perYear / 12;

type PlatStop = { label: string; short: string; people: number | null; perYear: number | null };
const PLATFORM: PlatStop[] = [
  { label: "Up to 20", short: "20", people: 20, perYear: 17_000 },
  { label: "Up to 50", short: "50", people: 50, perYear: 16_000 },
  { label: "Up to 100", short: "100", people: 100, perYear: 14_400 },
  { label: "Up to 500", short: "500", people: 500, perYear: 11_000 },
  { label: "Up to 1,000", short: "1,000", people: 1_000, perYear: 7_600 },
  { label: "Up to 5,000", short: "5,000", people: 5_000, perYear: 1_800 },
  { label: "Up to 10,000", short: "10,000", people: 10_000, perYear: 1_000 },
  { label: "Over 10,000", short: "10,000+", people: null, perYear: null },
];

const BELTS = [
  { name: "White", bg: "#f2f2ee", ink: "#141414" },
  { name: "Yellow", bg: "#f2c230", ink: "#2a2000" },
  { name: "Orange", bg: "#ee8a2a", ink: "#2a1400" },
  { name: "Green", bg: "#3f9a4c", ink: "#ffffff" },
  { name: "Black", bg: "#111214", ink: "#ffffff" },
];

function Glyph({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function Ticks({ items, tone }: { items: ReactNode[]; tone: string }) {
  return (
    <ul className={s.ticks} style={{ ["--tone" as string]: tone } as CSSProperties}>
      {items.map((item, i) => <li key={i}><span aria-hidden>✓</span>{item}</li>)}
    </ul>
  );
}

/** A draggable scale with a marker under each stop. */
function Scale<T extends { short: string }>({ id, label, stops, index, onChange, tone, axis }: {
  id: string;
  label: ReactNode;
  stops: T[];
  index: number;
  onChange: (i: number) => void;
  tone: string;
  axis: string;
}) {
  return (
    <div className={s.scale} style={{ ["--tone" as string]: tone } as CSSProperties}>
      <label htmlFor={id} className={s.scaleLabel}>{label}</label>
      <input id={id} type="range" min={0} max={stops.length - 1} step={1} value={index} onChange={(e) => onChange(Number(e.target.value))} />
      <ol className={s.marks} aria-hidden>
        {stops.map((stop, i) => (
          <li key={stop.short} data-on={i === index || undefined} style={{ left: `${(i / (stops.length - 1)) * 100}%` }} data-edge={i === 0 ? "start" : i === stops.length - 1 ? "end" : undefined}>
            <i />
            <span>{stop.short}</span>
          </li>
        ))}
      </ol>
      <p className={s.axis} aria-hidden>{axis}</p>
    </div>
  );
}

export default function SigmafyOfferLadder() {
  const [statsIdx, setStatsIdx] = useState(STATS.length - 1);
  const [platIdx, setPlatIdx] = useState(PLATFORM.length - 2);
  const st = STATS[statsIdx];
  const pl = PLATFORM[platIdx];
  const discount = pl.perYear === null ? 0.97 : 1 - pl.perYear / LIST;
  const monthly = pl.perYear !== null && pl.people !== null ? (pl.perYear * pl.people) / 12 : null;

  return (
    <div className={s.page}>
      {/* ---------- Masthead ---------- */}
      <section className={`k-shell ${s.mast}`}>
        <p className="k-mono k-mono--ember">Pricing · Sigmafy</p>
        <h1>We build the whole system around your business.</h1>
        <p className={s.lede}>The exact statistics tools your people need. Training written around your processes and your examples. Projects that run the way your company works. All in one place.</p>
        <span className={s.draft}>For review · prices are a first proposal</span>
      </section>

      {/* ---------- Three pillars ---------- */}
      <section className={`k-shell ${s.pillars}`} aria-label="What we build for you">
        <div className={s.pillar} data-tone="stats">
          <span className={s.pillarIcon}><Glyph d="M3 12h3l3-8 4 16 3-8h5" /></span>
          <b>Your tools</b>
          <p>The statistics apps your people actually use, each with a video guide and an AI assistant that picks the right test.</p>
        </div>
        <div className={s.pillar} data-tone="platform">
          <span className={s.pillarIcon}><Glyph d="M2 9l10-5 10 5-10 5z M6 11v5c2 2 10 2 12 0v-5" /></span>
          <b>Your training</b>
          <p>A full curriculum from White to Black Belt, built on your examples, your language and your logo.</p>
          <span className={s.beltRow}>{BELTS.map((b) => <span key={b.name} className={s.belt} style={{ background: b.bg, color: b.ink }}>{b.name}</span>)}</span>
        </div>
        <div className={s.pillar} data-tone="coach">
          <span className={s.pillarIcon}><Glyph d="M9 3h6v3H9z M8 4.5H6v16.5h12V4.5h-2 M9 12l2 2 4-4" /></span>
          <b>Your projects</b>
          <p>Real improvement projects, guided step by step, signed off by your sponsors and tracked to the rand they save.</p>
        </div>
      </section>

      {/* ---------- Two cards ---------- */}
      <section className={`k-shell ${s.cards}`} aria-label="Prices">
        {/* Statistics only */}
        <article className={s.card} data-tone="stats">
          <p className={s.cardEyebrow}>Statistics only</p>
          <h2>Sigmafy Statistics</h2>
          <p className={s.cardText}>The statistics tools on their own, for the people who analyse the data.</p>
          <div className={s.price}>
            <span className="k-num">{rand(st.rate)}</span>
            <small>/ person / month</small>
          </div>
          <Scale
            id="sig-stats"
            label={<>How many people? <b>{st.label}</b></>}
            stops={STATS}
            index={statsIdx}
            onChange={setStatsIdx}
            tone="var(--sx-stats)"
            axis="Number of people"
          />
          <Ticks tone="var(--sx-stats)" items={["17 apps, 313 tools", "A video guide for every tool", "AI assistants that pick the right test", "Desktop app for private data"]} />
          <p className={s.statsNote}>Taking the Platform? Statistics is already included, free.</p>
          <TrackedLink href="https://stats.sigmafy.co/pricing" eventOffer="sigmafy statistics" className={`k-btn k-btn--ghost ${s.cta}`}>Try Statistics</TrackedLink>
        </article>

        {/* Platform */}
        <article className={`${s.card} ${s.platform}`} data-tone="platform">
          <span className={s.badge}>Built around your business</span>
          <div className={s.platHead}>
            <div className={s.platIntro}>
              <p className={s.cardEyebrow}>The full platform</p>
              <h2>Sigmafy Platform</h2>
            </div>
            <div className={s.platSide}>
            <div className={s.discount} style={{ ["--a" as string]: (0.12 + 0.78 * discount).toFixed(2) } as CSSProperties} data-deep={discount > 0.55 || undefined} aria-live="polite">
              <b className="k-num">{pl.perYear === null ? "Best rate" : `${Math.round(discount * 100)}% off`}</b>
              <small>{pl.perYear === null ? "priced with you" : `off ${rand(perMonth(LIST))} a person a month`}</small>
            </div>
            </div>
            <div className={s.platPrice} aria-live="polite">
              <div><span className="k-num">{pl.perYear === null ? "Speak to sales" : rand(perMonth(pl.perYear))}</span>{pl.perYear !== null && <small>/ person / month</small>}</div>
              {monthly !== null && <b className="k-num">{rand(monthly)} a month in total</b>}
              <small>{pl.people === null ? "For over 10,000 people at a time" : `${pl.label.toLowerCase()} people at a time, every course`}</small>
            </div>
          </div>

          <div className={s.freeBanner}>
            <span className={s.freeIcon}><Glyph d="M3 12h3l3-8 4 16 3-8h5" size={22} /></span>
            <div>
              <b>Sigmafy Statistics is free with the Platform</b>
              <p>Everyone on the Platform gets all 17 statistics apps at no extra cost. You don&rsquo;t pay for Statistics on top.</p>
            </div>
            <span className={s.freeTag}>Free</span>
          </div>

          <p className={s.cardText}>Every course from White to Black Belt, Statistics and projects, built around how your company works. Priced by how many people use it at a time.</p>

          <div className={s.scaleBox}>
            <Scale
              id="sig-platform"
              label={<>How many people at a time? <b>{pl.label}</b> · every course for each of them</>}
              stops={PLATFORM}
              index={platIdx}
              onChange={setPlatIdx}
              tone="var(--sx-platform)"
              axis="Number of people at a time"
            />
          </div>

          <ul className={s.rules}>
            <li><b>Every course</b><span>White to Black Belt, as often as people need</span></li>
            <li><b>{pl.people === null ? "Over 10,000 at a time" : `${pl.label} at a time`}</b><span>Named people on the platform at the same time</span></li>
            <li><b>Swap people monthly</b><span>As people finish, bring the next group in</span></li>
            <li><b>12-month term</b><span>Billed monthly, so projects have time to deliver</span></li>
          </ul>

          <div className={s.columns}>
            <div>
              <p className={s.colHead}>Training</p>
              <Ticks tone="var(--sx-platform)" items={["Self-paced, prerecorded, White to Black Belt", "Your curriculum and materials, built for you", "Hundreds of videos, updated all the time", "Practice exams and certification exams", "Templates, checklists and worked examples"]} />
            </div>
            <div>
              <p className={s.colHead}>Projects and results</p>
              <Ticks tone="var(--sx-platform)" items={["Guided projects, step by step through DMAIC", "An AI project coach across tools and implementation", "Sponsor sign-off and savings tracking", "Statistics for everyone", "White, Yellow and Orange Belts certified online"]} />
            </div>
          </div>

          <div className={s.platFoot}>
            <span>12-month term, billed monthly. Your programme is built once, in 2–4 weeks: R150,000–R350,000.</span>
            <TrackedLink href="/contact?interest=training" eventOffer="sigmafy platform" className="k-btn k-btn--solid">Plan your platform</TrackedLink>
          </div>
        </article>
      </section>

      {/* ---------- Guided Deployment ---------- */}
      <section className="k-shell">
        <div className={s.guided}>
          <div className={s.guidedText}>
            <p className={s.guidedEyebrow}>Guided Deployment · on top of the Platform</p>
            <h2>Want our Master Black Belts in the room?</h2>
            <p>Our coaches work alongside your people: training them in person, coaching every project through to sign-off, and certifying your Green and Black Belts. Your training lands, your projects are done properly, and the savings are real.</p>
            <ul className={s.chips}>
              <li>Training on site, virtual or hybrid</li>
              <li>Project coaching and sign-off</li>
              <li>Green and Black Belts certified</li>
              <li>A programme lead</li>
              <li>Your Black Belts trained to coach</li>
            </ul>
          </div>
          <div className={s.guidedCta}>
            <small>Every deployment is personal</small>
            <TrackedLink href="/contact?interest=training" eventOffer="sigmafy guided deployment" className={`k-btn ${s.emberBtn}`}>Speak to sales</TrackedLink>
          </div>
        </div>
        <p className={s.note}>Prices ex VAT, billed monthly on an annual term. The Platform is self-paced with every course for everyone in your band; trainer-led deployments are priced separately. Your final quote follows a scoping call.</p>
      </section>
    </div>
  );
}
