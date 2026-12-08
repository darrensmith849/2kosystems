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
 * Corporates choose how often they pay: monthly, quarterly, twice a year or
 * yearly, with a little off for paying further ahead.
 * One person on their own pays R1,999 a month to learn (12-month minimum),
 * then R499 a month as a member from month 13, or once they finish Black
 * Belt (agreed 8 December 2026).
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

/** One person paying alone, a month: the anchor for the Platform's discount. */
const INDIVIDUAL = 1_999;
const KEEP = 499;

/** Platform prices are agreed per person per year and shown per person per month. */
const perMonth = (perYear: number) => perYear / 12;

type PlatStop = { label: string; short: string; people: number | null; perYear: number | null };
const PLATFORM: PlatStop[] = [
  { label: "5 people", short: "5", people: 5, perYear: 20_000 },
  { label: "10 people", short: "10", people: 10, perYear: 18_500 },
  { label: "20 people", short: "20", people: 20, perYear: 17_000 },
  { label: "50 people", short: "50", people: 50, perYear: 16_000 },
  { label: "100 people", short: "100", people: 100, perYear: 14_400 },
  { label: "500 people", short: "500", people: 500, perYear: 11_000 },
  { label: "1,000 people", short: "1,000", people: 1_000, perYear: 7_600 },
  { label: "5,000 people", short: "5,000", people: 5_000, perYear: 1_800 },
  { label: "10,000 people", short: "10,000", people: 10_000, perYear: 1_000 },
  { label: "Over 10,000", short: "10,000+", people: null, perYear: null },
];

/** The smallest Platform a company can take. */
const PLATFORM_MIN = 5;

/**
 * A year's Platform price for an exact number of people. The listed points
 * are fixed; between two points the total rises in a straight line, so adding
 * people never lowers the total (no cliff at a band edge). Null above 10,000.
 */
function platformYearTotal(people: number): number | null {
  const points = PLATFORM.filter((p): p is PlatStop & { people: number; perYear: number } => p.people !== null && p.perYear !== null)
    .map((p) => ({ people: p.people, total: p.people * p.perYear }));
  const n = Math.max(people, PLATFORM_MIN);
  if (n > points[points.length - 1].people) return null;
  const hi = points.findIndex((p) => n <= p.people);
  if (hi === 0) return points[0].total;
  const a = points[hi - 1];
  const b = points[hi];
  return a.total + ((n - a.people) / (b.people - a.people)) * (b.total - a.total);
}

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


type Billing = { id: string; label: string; months: number; off: number; every: string };

/** How often a company pays on its 12-month term, and what paying ahead saves. */
const BILLING: Billing[] = [
  { id: "monthly", label: "Monthly", months: 1, off: 0, every: "each month" },
  { id: "quarterly", label: "Quarterly", months: 3, off: 0.03, every: "each quarter" },
  { id: "half", label: "Twice a year", months: 6, off: 0.05, every: "every six months" },
  { id: "yearly", label: "Yearly", months: 12, off: 0.1, every: "once a year" },
];

type Term = { id: string; label: string; off: number };

/** How long a company signs up for. Three years locks the price and takes a little more off. */
const TERMS: Term[] = [
  { id: "1y", label: "1-year", off: 0 },
  { id: "3y", label: "3-year", off: 0.1 },
];

/** One person buying alone: a year of learning, then membership for a quarter of the price. */
function Individuals() {
  return (
    <section id="just-you" className="k-shell" aria-label="For one person">
      <div className={s.solo}>
        <div className={s.soloHead}>
          <p className={s.cardEyebrow} style={{ ["--tone" as string]: "var(--warm-70)" } as CSSProperties}>Just you</p>
          <h2>Learning on your own?</h2>
          <p className={s.cardText}>Pay to learn for your first year. After that, stay a member for a quarter of the price.</p>
        </div>
        <ol className={s.path}>
          <li className={s.step} data-tone="platform">
            <p className={s.stepWhen}>Months 1 to 12</p>
            <h3>Learn</h3>
            <div className={s.price}><span className="k-num">{rand(INDIVIDUAL)}</span><small>/ month</small></div>
            <p className={s.stepLine}>Every course, White to Black Belt, with Statistics, projects and exams.</p>
          </li>
          <li className={s.arrow} aria-hidden>→</li>
          <li className={s.step} data-tone="stats">
            <p className={s.stepWhen}>From month 13</p>
            <h3>Member</h3>
            <div className={s.price}><span className="k-num">{rand(KEEP)}</span><small>/ month</small></div>
            <p className={s.stepLine}>Keep Statistics, your project tools, refreshers and every new course. Month to month.</p>
          </li>
        </ol>
        <div className={s.soloFoot}>
          <span>12-month minimum to learn. Finish Black Belt sooner and you become a member sooner. Green and Black Belt certificates are issued once your project is signed off.</span>
          <TrackedLink href="/contact?interest=training" eventOffer="sigmafy individual" className="k-btn k-btn--solid">Start learning</TrackedLink>
        </div>
      </div>
    </section>
  );
}

/** What each plan includes, side by side. */
function Compare() {
  const rows: [string, boolean, boolean, boolean][] = [
    ["17 statistics apps, 313 tools, video guides", true, true, true],
    ["AI assistants that pick the right test", true, true, true],
    ["Every course, White to Black Belt, self-paced", false, true, true],
    ["Your curriculum, built on your examples and logo", false, true, true],
    ["Practice and certification exams", false, true, true],
    ["Guided projects through DMAIC with an AI coach", false, true, true],
    ["Sponsor sign-off and savings tracking", false, true, true],
    ["Master Black Belts training and coaching in person", false, false, true],
    ["Green and Black Belts certified, a programme lead", false, false, true],
  ];
  return (
    <section className="k-shell" aria-label="What is in each plan">
      <div className={s.compare}>
        <table>
          <thead>
            <tr><th>What&rsquo;s in each</th><th data-tone="stats">Statistics</th><th data-tone="platform">Platform</th><th data-tone="coach">Guided Deployment</th></tr>
          </thead>
          <tbody>
            {rows.map(([label, ...has]) => (
              <tr key={label}><td>{label}</td>{has.map((on, i) => <td key={i} data-tone={["stats", "platform", "coach"][i]}>{on ? <span aria-label="Included">✓</span> : <span className={s.dash} aria-label="Not included">–</span>}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function SigmafyOfferLadder({ embedded = false }: { embedded?: boolean }) {
  const [statsIdx, setStatsIdx] = useState(STATS.length - 1);
  const [platIdx, setPlatIdx] = useState(PLATFORM.length - 2);
  const [billIdx, setBillIdx] = useState(0);
  const [termIdx, setTermIdx] = useState(0);
  const st = STATS[statsIdx];
  const pl = PLATFORM[platIdx];
  const bill = BILLING[billIdx];
  const term = TERMS[termIdx];
  const pay = (perMonthRate: number) => perMonthRate * (1 - bill.off) * (1 - term.off);
  const saving = 1 - (1 - bill.off) * (1 - term.off);
  const platRate = pl.perYear === null ? null : pay(perMonth(pl.perYear));
  const discount = platRate === null ? 0.97 : 1 - platRate / INDIVIDUAL;
  const platYear = pl.people === null ? null : platformYearTotal(pl.people);
  const platBill = platYear === null ? null : pay(platYear / 12) * bill.months;

  return (
    <div className={s.page} data-embedded={embedded || undefined}>
      {/* ---------- Masthead ---------- */}
      {!embedded && (
        <section className={`k-shell ${s.mast}`}>
          <p className="k-mono k-mono--ember">Pricing · Sigmafy</p>
          <h1>We build the whole system around your business.</h1>
          <p className={s.lede}>The exact statistics tools your people need. Training written around your processes and your examples. Projects that run the way your company works. All in one place.</p>
          <div className={s.who}>
            <a href="#prices"><b>For your company</b><span>from {rand(pay(perMonth(PLATFORM[PLATFORM.length - 2].perYear ?? 0)))} a person a month</span></a>
            <a href="#just-you"><b>Just you</b><span>{rand(INDIVIDUAL)} a month to learn, then {rand(KEEP)} as a member</span></a>
          </div>
        </section>
      )}

      {/* ---------- How often you pay, and for how long ---------- */}
      <section className={`k-shell ${s.billing}`} aria-label="How you pay">
        <p>
          Pay{" "}
          <label className={s.pick}>
            <span className="sr-only">How often you pay</span>
            <select value={billIdx} onChange={(e) => setBillIdx(Number(e.target.value))}>
              {BILLING.map((b, i) => <option key={b.id} value={i}>{b.label.toLowerCase()}{b.off > 0 ? ` (save ${Math.round(b.off * 100)}%)` : ""}</option>)}
            </select>
          </label>{" "}
          on a{" "}
          <label className={s.pick}>
            <span className="sr-only">How long you sign up for</span>
            <select value={termIdx} onChange={(e) => setTermIdx(Number(e.target.value))}>
              {TERMS.map((tm, i) => <option key={tm.id} value={i}>{tm.label}{tm.off > 0 ? ` (save ${Math.round(tm.off * 100)}% more)` : ""}</option>)}
            </select>
          </label>{" "}
          term
          {saving > 0 && <em className={s.saveTag}>You save {Math.round(saving * 100)}%</em>}
          {term.off > 0 && <em className={s.lockTag}>Price locked for 3 years</em>}
        </p>
      </section>

      {/* ---------- Two cards ---------- */}
      <section id="prices" className={`k-shell ${s.cards}`} aria-label="Prices">
        {/* Statistics only */}
        <article className={s.card} data-tone="stats">
          <p className={s.cardEyebrow}>Statistics only</p>
          <h2>Sigmafy Statistics</h2>
          <p className={s.cardText}>The statistics tools on their own, for the people who analyse the data.</p>
          <div className={s.price} aria-live="polite">
            <span className="k-num">{rand(pay(st.rate))}</span>
            <small>/ person / month</small>
          </div>
          {bill.months > 1 && <p className={s.billedLine}>{rand(pay(st.rate) * bill.months)} a person, billed {bill.every}</p>}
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
            <div className={s.discount} style={{ ["--a" as string]: (0.12 + 0.78 * discount).toFixed(2) } as CSSProperties} data-deep={discount > 0.55 || undefined} aria-live="polite">
              <b className="k-num">{pl.perYear === null ? "Best rate" : `${Math.round(discount * 100)}% off`}</b>
              <small>{pl.perYear === null ? "priced with you" : `vs ${rand(INDIVIDUAL)} for one person`}</small>
            </div>
            <div className={s.platPrice} aria-live="polite">
              <div><span className="k-num">{platRate === null ? "Speak to sales" : rand(platRate)}</span>{platRate !== null && <small>/ person / month</small>}</div>
              {platBill !== null && <b className="k-num">{rand(platBill)} billed {bill.every}</b>}
              <small>{pl.people === null ? "For over 10,000 people at a time" : `${pl.label} at a time, every course`}</small>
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

          <p className={s.smooth}>Between these points the price rises smoothly, so adding people never lowers your total. From {PLATFORM_MIN} people.</p>

          <div className={s.platFoot}>
            <span>1- or 3-year term, paid monthly, quarterly, twice a year or yearly. {pl.people !== null && pl.people < 20 ? "Teams under 20 start on our standard courses, with no build fee." : "Your programme is built once, in 2–4 weeks: R150,000–R350,000."}</span>
            <TrackedLink href="/contact?interest=training" eventOffer="sigmafy platform" className="k-btn k-btn--solid">Plan your platform</TrackedLink>
          </div>
        </article>
      </section>

      <Individuals />

      <Compare />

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
        <p className={s.note}>Prices ex VAT, on a 1-year or 3-year term, paid monthly, quarterly, twice a year or yearly in advance; paying further ahead costs less, and a 3-year term takes 10% more off and locks the price with no yearly increase. We invoice against your purchase order. The Platform is self-paced with every course for everyone on it, priced for your exact number of people at a time (from 5; teams under 20 use our standard courses with no build fee), with the total rising smoothly between the points shown; trainer-led deployments are priced separately. Your final quote follows a scoping call. Learn and Member are for one person paying for themselves, ex VAT, paid monthly.</p>
      </section>
    </div>
  );
}
