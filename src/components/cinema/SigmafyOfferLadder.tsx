"use client";

import { useState, type ReactNode } from "react";
import TrackedLink from "@/components/cinema/TrackedLink";
import s from "./SigmafyOfferLadder.module.css";

/*
 * How Sigmafy is sold. The hero shows the product itself as floating screens;
 * the prices cover two things only: the Statistics portal (a sliding scale
 * per person) and the full portal (by company size). Coaching and
 * implementation are priced with sales. Prices are a first proposal for
 * review; they move into lib/pricing.ts once signed off.
 */

const rand = (n: number) => `R${Math.round(n).toLocaleString("en-US")}`;

/* ---------- Statistics portal: graduated, like tax brackets, so the total never drops at a boundary ---------- */
type Step = { upTo: number; rate: number; label: string };
const STATS_STEPS: Step[] = [
  { upTo: 4, rate: 790, label: "1–4" },
  { upTo: 19, rate: 590, label: "5–19" },
  { upTo: 49, rate: 450, label: "20–49" },
  { upTo: 99, rate: 350, label: "50–99" },
  { upTo: Infinity, rate: 250, label: "100+" },
];
const STATS_MAX = 250;

function statsMonthly(people: number): number {
  let total = 0;
  let from = 0;
  for (const step of STATS_STEPS) {
    const inStep = Math.max(0, Math.min(people, step.upTo) - from);
    total += inStep * step.rate;
    from = step.upTo;
    if (people <= step.upTo) break;
  }
  return total;
}

/* ---------- Full portal: by company size ---------- */
type Band = { id: string; label: string; people: number; monthly: number };
const BANDS: Band[] = [
  { id: "250", label: "Up to 250", people: 250, monthly: 45_000 },
  { id: "1000", label: "Up to 1,000", people: 1_000, monthly: 120_000 },
  { id: "5000", label: "Up to 5,000", people: 5_000, monthly: 350_000 },
  { id: "10000", label: "Up to 10,000", people: 10_000, monthly: 550_000 },
];
const BUILD_FEE = "R150,000–R350,000";

const BELTS = [
  { name: "White", colour: "#f2f2ee", ink: "#141414" },
  { name: "Yellow", colour: "#f2c230", ink: "#2a2000" },
  { name: "Green", colour: "#3f9a4c", ink: "#ffffff" },
  { name: "Black", colour: "#111214", ink: "#ffffff" },
];

const TICK = "M5 12l5 5L20 7";

function Glyph({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function Features({ items }: { items: ReactNode[] }) {
  return (
    <ul className={s.features}>
      {items.map((item, i) => (
        <li key={i}><Glyph d={TICK} />{item}</li>
      ))}
    </ul>
  );
}

/* ---------- Hero screens (example data) ---------- */
const IMR = [10.1, 10.3, 9.8, 10.0, 10.2, 9.9, 10.4, 10.1, 9.7, 10.3, 10.0, 9.8, 10.2, 10.5, 9.6, 10.1, 10.3, 9.9];

function ImrChart() {
  const W = 260, H = 96;
  const x = (i: number) => 8 + (i * (W - 16)) / (IMR.length - 1);
  const y = (v: number) => H - 8 - ((v - 9.3) / (10.8 - 9.3)) * (H - 16);
  const line = IMR.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.chart} aria-hidden>
      <line x1="8" x2={W - 8} y1={y(10.68)} y2={y(10.68)} className={s.limit} />
      <line x1="8" x2={W - 8} y1={y(10.05)} y2={y(10.05)} className={s.centre} />
      <line x1="8" x2={W - 8} y1={y(9.42)} y2={y(9.42)} className={s.limit} />
      <path d={line} className={s.series} />
      {IMR.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="2.4" className={s.dot} />)}
    </svg>
  );
}

function HeroScreens() {
  return (
    <div className={s.stage} aria-hidden>
      <div className={`${s.screen} ${s.sProject}`}>
        <p className={s.scrLabel}>Project</p>
        <b className={s.scrTitle}>Reduce fill-weight giveaway</b>
        <ol className={s.phases}>
          {["Define", "Measure", "Analyse", "Improve", "Control"].map((p, i) => (
            <li key={p} data-state={i < 2 ? "done" : i === 2 ? "now" : undefined}><i />{p}</li>
          ))}
        </ol>
        <ul className={s.tasks}>
          <li data-done><Glyph d={TICK} size={13} />Baseline: 41.2 g over target</li>
          <li data-done><Glyph d={TICK} size={13} />Measurement system checked</li>
          <li><span />Root causes, fishbone</li>
        </ul>
      </div>

      <div className={`${s.screen} ${s.sStats}`}>
        <p className={s.scrLabel}>Statistics · I-MR Chart</p>
        <ImrChart />
        <div className={s.scrRow}><span>UCL 10.68 · LCL 9.42</span><b data-ok>Stable</b></div>
      </div>

      <div className={`${s.screen} ${s.sLesson}`}>
        <p className={s.scrLabel}>Green Belt · Lesson 7</p>
        <ol className={s.steps4}>
          {["Watch", "Walk", "Check", "Apply"].map((step, i) => (
            <li key={step} data-state={i === 0 ? "done" : i === 1 ? "now" : undefined}>{step}</li>
          ))}
        </ol>
        <div className={s.film}><span className={s.play} /><span className={s.tap} style={{ left: "62%", top: "38%" }} /><span className={s.tap} style={{ left: "28%", top: "64%" }} /></div>
        <p className={s.scrMuted}>Tap the waste you can see on the line</p>
      </div>

      <div className={`${s.screen} ${s.sValue}`}>
        <p className={s.scrLabel}>Savings this year</p>
        <b className={`k-num ${s.big}`}>R4.2m</b>
        <div className={s.valueBar}><span style={{ width: "58%" }} data-k="signed" /><span style={{ width: "24%" }} data-k="checked" /><span style={{ width: "18%" }} data-k="claimed" /></div>
        <div className={s.scrRow}><span>Signed off by finance</span><b className="k-num">R2.4m</b></div>
      </div>

      <div className={`${s.screen} ${s.sPeople}`}>
        <p className={s.scrLabel}>Your people</p>
        <ul className={s.beltCounts}>
          {[["White", 240, "#f2f2ee"], ["Yellow", 62, "#f2c230"], ["Green", 18, "#3f9a4c"], ["Black", 3, "#6b7077"]].map(([n, c, col]) => (
            <li key={n as string}><i style={{ background: col as string }} /><span>{n}</span><b className="k-num">{c}</b></li>
          ))}
        </ul>
      </div>

      <div className={`${s.screen} ${s.sSign}`}>
        <p className={s.scrLabel}>Sponsor sign-off</p>
        <div className={s.signRow}><span className={s.avatar}>TN</span><div><b>Measure phase</b><small>Approved by the sponsor</small></div><span className={s.ok}><Glyph d={TICK} size={14} /></span></div>
      </div>
    </div>
  );
}

export default function SigmafyOfferLadder() {
  const [people, setPeople] = useState(10);
  const [band, setBand] = useState<Band>(BANDS[1]);
  const statsTotal = statsMonthly(people);
  const statsEach = statsTotal / people;
  const nudge = statsTotal >= BANDS[0].monthly * 0.85;

  return (
    <div className={s.page}>
      {/* ---------- Hero ---------- */}
      <section className={`k-shell ${s.hero}`}>
        <div className={s.heroCopy}>
          <p className="k-mono k-mono--ember">Pricing · Sigmafy</p>
          <h1>Everything your improvement programme runs on, in one portal.</h1>
          <p className={s.lede}>Projects, statistics, training and the savings they deliver, in one place for your whole company. Start with the statistics tools, or run your whole programme on Sigmafy.</p>
          <span className={s.draft}>For review · prices are a first proposal</span>
        </div>
        <HeroScreens />
        <p className={s.example}>Example screens and data</p>
      </section>

      {/* ---------- Two ways to buy ---------- */}
      <section className={`k-shell ${s.cardsWrap}`} aria-labelledby="sig-buy">
        <h2 id="sig-buy" className={s.h2}>Two ways to buy</h2>
        <div className={s.cards}>
          {/* Statistics portal */}
          <article className={s.card}>
            <p className={s.cardStep}>Statistics portal</p>
            <h3>Sigmafy Statistics</h3>
            <p className={s.cardFor}>The statistics tools on their own. The more people, the less each one costs.</p>

            <div className={s.slider}>
              <div className={s.sliderHead}>
                <label htmlFor="sig-people">People</label>
                <output htmlFor="sig-people" className="k-num">{people}{people === STATS_MAX ? "+" : ""}</output>
              </div>
              <input id="sig-people" type="range" min={1} max={STATS_MAX} value={people} onChange={(e) => setPeople(Number(e.target.value))} />
              <div className={s.sliderScale} aria-hidden>
                {[1, 50, 100, 250].map((n) => <span key={n} style={{ left: `${((n - 1) / (STATS_MAX - 1)) * 100}%` }}>{n}</span>)}
              </div>
            </div>

            <div className={s.price}><span className="k-num">{rand(statsEach)}</span><small>a person, a month</small></div>
            <p className={s.priceAlt}><b className="k-num">{rand(statsTotal)}</b> a month for {people} {people === 1 ? "person" : "people"}</p>

            <ol className={s.ladder} aria-label="Price per person by number of people">
              {STATS_STEPS.map((step, i) => {
                const from = i === 0 ? 1 : STATS_STEPS[i - 1].upTo + 1;
                const active = people >= from;
                return (
                  <li key={step.label} data-active={active || undefined}>
                    <span className={s.ladderBar} style={{ height: `${(step.rate / STATS_STEPS[0].rate) * 100}%` }} />
                    <b className="k-num">{rand(step.rate)}</b>
                    <small>{step.label}</small>
                  </li>
                );
              })}
            </ol>
            <p className={s.small}>Each band is priced at its own rate, so adding a person never raises the total by more than one seat.</p>

            {nudge && <p className={s.nudge}>For about the same, the full portal gives up to 250 people Statistics plus courses, projects and savings tracking.</p>}

            <Features items={["All 17 apps and 313 tools", "Saved analyses and reports", "Desktop app for data that can't leave the building", "10 tools free, for anyone"]} />
            <TrackedLink href="https://stats.sigmafy.co/pricing" eventOffer="sigmafy statistics" className="k-btn k-btn--ghost">Try Statistics</TrackedLink>
          </article>

          {/* Full portal */}
          <article className={s.card} data-lead>
            <span className={s.badge}>Most companies start here</span>
            <p className={s.cardStep}>Full portal</p>
            <h3>Sigmafy Platform</h3>
            <p className={s.cardFor}>Your own programme for everyone: courses, projects, statistics and savings.</p>

            <div className={s.seg} role="radiogroup" aria-label="Company size">
              {BANDS.map((b) => (
                <button key={b.id} type="button" role="radio" aria-checked={band.id === b.id} onClick={() => setBand(b)}>{b.label}</button>
              ))}
            </div>

            <div className={s.price}><span className="k-num">{rand(band.monthly)}</span><small>a month</small></div>
            <p className={s.priceAlt}>{band.label.toLowerCase()} people · about <b className="k-num">{rand(band.monthly / band.people)}</b> a person a month · no seat counting</p>

            <Features items={[
              "Your own White to Black Belt courses, with your examples",
              "Projects with sponsor sign-off",
              "Statistics for everyone",
              "Savings tracking, signed off by finance",
              "Exams and certificates",
              <>Course build once: {BUILD_FEE}</>,
            ]} />
            <p className={s.small}>Over 10,000 people? We price it with you.</p>
            <TrackedLink href="/contact?interest=training" eventOffer="sigmafy platform" className="k-btn k-btn--solid">Plan your portal</TrackedLink>
          </article>
        </div>
      </section>

      {/* ---------- Coaching: with sales ---------- */}
      <section className={`k-shell`} aria-labelledby="sig-coach">
        <div className={s.coach}>
          <div>
            <p className="k-mono k-mono--ember">On top of the portal</p>
            <h2 id="sig-coach" className={s.h2}>Coaching and implementation</h2>
            <p className={s.lede2}>Our coaches work inside your business to make sure your projects are run properly and deliver real savings: project reviews and sign-off, live, virtual or hybrid sessions, and a programme lead. Priced to your programme.</p>
          </div>
          <TrackedLink href="/contact?interest=training" eventOffer="sigmafy coaching" className="k-btn k-btn--solid">Speak to sales</TrackedLink>
        </div>
      </section>

      {/* ---------- Who signs off ---------- */}
      <section className={`k-shell ${s.certWrap}`} aria-labelledby="sig-cert">
        <h2 id="sig-cert" className={s.h2}>Who signs off each belt</h2>
        <p className={s.lede2}>White and Yellow Belts certify on an online exam. Green and Black Belts need a real project signed off.</p>
        <div className={s.certGrid}>
          {BELTS.map((b, i) => (
            <div key={b.name} className={s.certCol}>
              <span className={s.certBelt} style={{ background: b.colour, color: b.ink }}>{b.name}</span>
              <div className={s.certCell} data-state={i < 2 ? "ok" : "needs"}><small>Portal only</small>{i < 2 ? "Online exam" : "Needs a project signer"}</div>
              <div className={s.certCell} data-state="ok"><small>With our coaching</small>{i < 2 ? "Online exam" : "Our coaches sign off"}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- How it starts ---------- */}
      <section className={`k-shell ${s.startWrap}`} aria-labelledby="sig-start">
        <h2 id="sig-start" className={s.h2}>How it starts</h2>
        <ol className={s.timeline}>
          <li><span className={s.when}>Week 0</span><b>Scoping call</b><p>Your people, your processes, the belts you need.</p></li>
          <li><span className={s.when}>Weeks 1–4</span><b>We build your courses</b><p>Your examples and language on our core. You check and sign off every module.</p></li>
          <li><span className={s.when}>Launch</span><b>Everyone signs in</b><p>Courses, projects and Statistics for every person in your band.</p></li>
          <li><span className={s.when}>Every month</span><b>Projects deliver</b><p>Savings tracked against a baseline and signed off by finance.</p></li>
        </ol>
        <div className={s.ctaRow}>
          <TrackedLink href="/contact?interest=training" eventOffer="sigmafy scoping call" className="k-btn k-btn--solid">Book a scoping call</TrackedLink>
          <TrackedLink href="/pricing/deployments" eventOffer="sigmafy to deployments" className="k-link">Compare with trainer-led deployments</TrackedLink>
        </div>
        <p className={s.note}>Prices ex VAT, billed monthly on an annual term. The course build is charged once. Your final quote follows a scoping call.</p>
      </section>
    </div>
  );
}
