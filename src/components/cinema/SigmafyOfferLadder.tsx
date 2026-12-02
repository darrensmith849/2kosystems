"use client";

import { useState, type ReactNode } from "react";
import TrackedLink from "@/components/cinema/TrackedLink";
import s from "./SigmafyOfferLadder.module.css";

/*
 * Sigmafy's three steps on one page: Statistics on its own, the Platform
 * (a company's own programme, Statistics included) and Coaching on top.
 * Prices are the first proposal for review; they live here until signed off,
 * then move into lib/pricing.ts beside the deployment rates.
 */

const rand = (n: number) => `R${Math.round(n).toLocaleString("en-US")}`;

type Band = { id: string; label: string; people: number; monthly: number };
const BANDS: Band[] = [
  { id: "250", label: "Up to 250", people: 250, monthly: 45_000 },
  { id: "1000", label: "Up to 1,000", people: 1_000, monthly: 120_000 },
  { id: "5000", label: "Up to 5,000", people: 5_000, monthly: 350_000 },
  { id: "10000", label: "Up to 10,000", people: 10_000, monthly: 550_000 },
];

type Pack = { id: string; name: string; days: number; monthly: number; note: string };
const PACKS: Pack[] = [
  { id: "none", name: "None", days: 0, monthly: 0, note: "Your own people run the projects" },
  { id: "starter", name: "Starter", days: 2, monthly: 19_000, note: "2 coaching days a month" },
  { id: "programme", name: "Programme", days: 6, monthly: 57_000, note: "6 days, programme lead, savings report" },
  { id: "partner", name: "Partner", days: 20, monthly: 190_000, note: "20 days, a coach in the building" },
];

const BUILD_FEE = "R150,000–R350,000";

/* The 17 statistics apps, as on the Sigmafy home screen: own icon, own colour. */
const APPS: { name: string; hue: number; d: string }[] = [
  { name: "Control Charts", hue: 250, d: "M3 12h3l3-8 4 16 3-8h5" },
  { name: "Capability", hue: 150, d: "M12 3a9 9 0 109 9 M12 7a5 5 0 105 5 M12 11a1 1 0 101 1 M21 3l-7 7" },
  { name: "Measure", hue: 85, d: "M2.5 17.5L17.5 2.5l4 4-15 15zM6 14l2 2 M9 11l2 2 M12 8l2 2 M15 5l2 2" },
  { name: "Tests", hue: 270, d: "M9 3h6 M10 3v6L4 19a2 2 0 002 2h12a2 2 0 002-2L14 9V3 M7 14h10" },
  { name: "Regression", hue: 180, d: "M3 21h18 M3 3v18 M7 16a1.2 1.2 0 110 .01 M11 11a1.2 1.2 0 110 .01 M14 14a1.2 1.2 0 110 .01 M17 7a1.2 1.2 0 110 .01 M20 12a1.2 1.2 0 110 .01" },
  { name: "Design (DOE)", hue: 330, d: "M9 3h6 M9 3v6L4 18a2 2 0 002 2h12a2 2 0 002-2L15 9V3 M5 14h14" },
  { name: "Explore", hue: 200, d: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5" },
  { name: "Time Series", hue: 225, d: "M3 12c2 0 2-4 4-4s2 8 4 8 2-8 4-8 2 4 4 4 2-2 3-2" },
  { name: "Reliability", hue: 50, d: "M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6zM9 12l2 2 4-4" },
  { name: "Predict", hue: 165, d: "M6 3v12 M6 18a3 3 0 100 .01 M18 8a3 3 0 100 .01 M18 11v1a3 3 0 01-3 3h-3a3 3 0 00-3 3" },
  { name: "Sample Size", hue: 120, d: "M12 14l4-4 M12 21a9 9 0 110-18 9 9 0 019 9 M5 17a8 8 0 0114 0" },
  { name: "Assistants", hue: 300, d: "M12 3l1.8 4.5L18 9l-4.2 1.5L12 15l-1.8-4.5L6 9l4.2-1.5z" },
];

const BELTS = [
  { name: "White", colour: "#f2f2ee", ink: "#141414" },
  { name: "Yellow", colour: "#f2c230", ink: "#2a2000" },
  { name: "Green", colour: "#3f9a4c", ink: "#ffffff" },
  { name: "Black", colour: "#111214", ink: "#ffffff" },
];

function Glyph({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const TICK = "M5 12l5 5L20 7";

function Features({ items }: { items: ReactNode[] }) {
  return (
    <ul className={s.features}>
      {items.map((item, i) => (
        <li key={i}><Glyph d={TICK} size={16} />{item}</li>
      ))}
    </ul>
  );
}

export default function SigmafyOfferLadder() {
  const [band, setBand] = useState<Band>(BANDS[1]);
  const [pack, setPack] = useState<Pack>(PACKS[1]);
  const monthly = band.monthly + pack.monthly;
  const platformShare = (band.monthly / monthly) * 100;

  return (
    <div className={s.page}>
      {/* ---------- Masthead ---------- */}
      <section className={`k-shell ${s.mast}`}>
        <p className="k-mono k-mono--ember">Pricing · Sigmafy</p>
        <h1>Your own Lean Six Sigma programme, on one platform.</h1>
        <p className={s.lede}>Start with the statistics tools. Run your whole programme on the Platform. Add our coaches when you want finished projects and banked savings.</p>
        <span className={s.draft}>For review · prices are a first proposal</span>
      </section>

      {/* ---------- The picture: what sits inside what ---------- */}
      <section className={`k-shell ${s.nestWrap}`} aria-label="How Statistics, the Platform and Coaching fit together">
        <div className={s.coachFrame}>
          <div className={s.frameLabel} data-tone="coach">
            <span className={s.stepNo}>3</span>Coaching<small>Our trainers on your real projects</small>
          </div>

          <div className={s.platformFrame}>
            <div className={s.frameLabel} data-tone="platform">
              <span className={s.stepNo}>2</span>Sigmafy Platform<small>Your company&apos;s own programme, for everyone</small>
            </div>

            <div className={s.platformInner}>
              <div className={s.courses}>
                <p className="k-mono">Your courses</p>
                <div className={s.beltStack}>
                  {BELTS.map((b, i) => (
                    <div key={b.name} className={s.belt} style={{ background: b.colour, color: b.ink, marginLeft: `${i * 6}%` }}>
                      <span>{b.name} Belt</span>
                      <small>{i < 2 ? "Online exam" : "Exam and a real project"}</small>
                    </div>
                  ))}
                </div>
                <p className={s.small}>Prerecorded, with your examples, your language and your logo. Built in 2–4 weeks on our core and signed off by you.</p>
              </div>

              <div className={s.stats}>
                <div className={s.frameLabel} data-tone="stats">
                  <span className={s.stepNo}>1</span>Sigmafy Statistics<small>17 apps · 313 tools</small>
                </div>
                <div className={s.appGrid}>
                  {APPS.map((a) => (
                    <div key={a.name} className={s.app}>
                      <span className={s.appTile} style={{ ["--h" as string]: a.hue }}><Glyph d={a.d} size={20} /></span>
                      <span className={s.appName}>{a.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <ul className={s.coachChips}>
            <li>Live, virtual or hybrid</li>
            <li>Project reviews and sign-off</li>
            <li>Programme lead</li>
            <li>Monthly savings report</li>
            <li>Train your own coaches</li>
          </ul>
        </div>
        <p className={s.caption}>The software has no seat limit. Coaching is our people&apos;s time, so it is priced on its own.</p>
      </section>

      {/* ---------- Three steps, priced ---------- */}
      <section className={`k-shell ${s.cardsWrap}`} aria-labelledby="sig-steps">
        <h2 id="sig-steps" className={s.h2}>Three steps. Start at any of them.</h2>
        <div className={s.cards}>
          <article className={s.card} data-tone="stats">
            <p className={s.cardStep}>Step 1</p>
            <h3>Sigmafy Statistics</h3>
            <p className={s.cardFor}>For an analyst or a small team who needs the tools.</p>
            <div className={s.price}><span className="k-num">$49</span><small>a person, a month</small></div>
            <p className={s.priceAlt}>Team of 5: $199 a month · 10 tools free</p>
            <Features items={["All 17 apps and 313 tools", "Saved analyses and reports", "Desktop app for data that can't leave the building"]} />
            <TrackedLink href="https://stats.sigmafy.co/pricing" eventOffer="sigmafy statistics" className="k-btn k-btn--ghost">Try Statistics</TrackedLink>
          </article>

          <article className={s.card} data-tone="platform" data-lead>
            <span className={s.badge}>Most companies start here</span>
            <p className={s.cardStep}>Step 2</p>
            <h3>Sigmafy Platform</h3>
            <p className={s.cardFor}>For a company that wants its own programme, run by its own people.</p>
            <div className={s.price}><small>from</small><span className="k-num">R45,000</span><small>a month</small></div>
            <ol className={s.bands}>
              {BANDS.map((b) => (
                <li key={b.id}><span>{b.label} people</span><b className="k-num">{rand(b.monthly)}</b></li>
              ))}
            </ol>
            <Features items={["Your own White to Black Belt courses", "Exams, projects and certificates", "Statistics for everyone", <>Course build once: {BUILD_FEE}</>]} />
            <TrackedLink href="/contact?interest=training" eventOffer="sigmafy platform" className="k-btn k-btn--solid">Plan your platform</TrackedLink>
          </article>

          <article className={s.card} data-tone="coach">
            <p className={s.cardStep}>Step 3 · on top of the Platform</p>
            <h3>Coaching</h3>
            <p className={s.cardFor}>For a company that wants finished projects and banked savings.</p>
            <div className={s.price}><small>from</small><span className="k-num">R19,000</span><small>a month</small></div>
            <ol className={s.bands}>
              {PACKS.slice(1).map((p) => (
                <li key={p.id}><span>{p.name}, {p.days} days</span><b className="k-num">{rand(p.monthly)}</b></li>
              ))}
            </ol>
            <Features items={["Live, virtual or hybrid", "Project reviews and sign-off", "Extra day R9,500 virtual, R12,500 on site", "Train a coach: R25,000 per Black Belt"]} />
            <TrackedLink href="/contact?interest=training" eventOffer="sigmafy coaching" className="k-btn k-btn--ghost">Talk to a coach</TrackedLink>
          </article>
        </div>
      </section>

      {/* ---------- Build your monthly price ---------- */}
      <section className={`k-shell ${s.calcWrap}`} aria-labelledby="sig-calc">
        <div className={s.calc}>
          <div className={s.calcPick}>
            <h2 id="sig-calc" className={s.h2}>Your monthly price</h2>
            <p className={s.pickLabel}>How many people?</p>
            <div className={s.seg} role="radiogroup" aria-label="Company size">
              {BANDS.map((b) => (
                <button key={b.id} type="button" role="radio" aria-checked={band.id === b.id} onClick={() => setBand(b)}>{b.label}</button>
              ))}
            </div>
            <p className={s.pickLabel}>How much coaching?</p>
            <div className={s.seg} role="radiogroup" aria-label="Coaching">
              {PACKS.map((p) => (
                <button key={p.id} type="button" role="radio" aria-checked={pack.id === p.id} onClick={() => setPack(p)}>{p.name}</button>
              ))}
            </div>
            <p className={s.small}>{pack.note}.</p>
          </div>

          <div className={s.calcResult} aria-live="polite">
            <p className="k-mono">Per month, ex VAT</p>
            <p className={`k-num ${s.total}`}>{rand(monthly)}</p>
            <div className={s.bar} aria-hidden>
              <span className={s.barPlatform} style={{ width: `${platformShare}%` }} />
              {pack.monthly > 0 && <span className={s.barCoach} style={{ width: `${100 - platformShare}%` }} />}
            </div>
            <dl className={s.split}>
              <div><dt><i data-tone="platform" />Platform, {band.label.toLowerCase()} people</dt><dd className="k-num">{rand(band.monthly)}</dd></div>
              <div><dt><i data-tone="coach" />Coaching, {pack.name.toLowerCase()}</dt><dd className="k-num">{pack.monthly ? rand(pack.monthly) : "—"}</dd></div>
            </dl>
            <p className={s.small}>{rand(monthly * 12)} a year · about {rand(monthly / band.people)} a person a month at the full band · plus the course build once</p>
          </div>
        </div>
      </section>

      {/* ---------- Who certifies ---------- */}
      <section className={`k-shell ${s.certWrap}`} aria-labelledby="sig-cert">
        <h2 id="sig-cert" className={s.h2}>Who signs off each belt</h2>
        <p className={s.lede2}>White and Yellow Belts certify on an online exam. Green and Black Belts need a real project signed off.</p>
        <div className={s.certGrid}>
          {BELTS.map((b, i) => (
            <div key={b.name} className={s.certCol}>
              <span className={s.certBelt} style={{ background: b.colour, color: b.ink }}>{b.name}</span>
              <div className={s.certCell} data-state={i < 2 ? "ok" : "needs"}><small>Platform</small>{i < 2 ? "Online exam" : "Needs a project signer"}</div>
              <div className={s.certCell} data-state="ok"><small>With Coaching</small>{i < 2 ? "Online exam" : "Our coaches sign off"}</div>
              <div className={s.certCell} data-state="ok"><small>Your own coaches</small>{i < 2 ? "Online exam" : i === 2 ? "Your Black Belts sign off" : "Our coaches sign off"}</div>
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
          <li><span className={s.when}>Every month</span><b>Projects deliver</b><p>With Coaching, our trainers review projects and report the savings.</p></li>
        </ol>
        <div className={s.ctaRow}>
          <TrackedLink href="/contact?interest=training" eventOffer="sigmafy scoping call" className="k-btn k-btn--solid">Book a scoping call</TrackedLink>
          <TrackedLink href="/pricing/deployments" eventOffer="sigmafy to deployments" className="k-link">Compare with trainer-led deployments</TrackedLink>
        </div>
        <p className={s.note}>Prices ex VAT, billed monthly on an annual term. The course build is charged once. Statistics prices are in US dollars, as on stats.sigmafy.co. Your final quote follows a scoping call.</p>
      </section>
    </div>
  );
}
