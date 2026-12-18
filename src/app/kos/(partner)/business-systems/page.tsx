import type { Metadata } from "next";
import Link from "next/link";
import Rise from "@/components/cinema/Rise";
import ClientStrip from "@/components/cinema/ClientStrip";
import SystemsReadout from "@/components/kos/SystemsReadout";
import { SYSTEMS } from "@/lib/kos/services";
import { RATES, TERMS, TIMEBOX } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business systems",
  description: `Job cards, compliance, asset registers and spreadsheets rebuilt as real systems. Fixed scope from ${RATES.assetRegister}.`,
  alternates: { canonical: "/business-systems" },
};

/* The systems side, summarised. Each productised system keeps its full page
   on 2ko.co.za; prices and timeboxes come from the same pricing.ts. */

const BIGGER = [
  { h: "Pilot", price: `from ${RATES.pilotFrom}`, time: TIMEBOX.pilot, p: "One workflow, fixed scope, proven on your real work before anything bigger." },
  { h: "Phased build", price: `${RATES.buildFrom} to ${RATES.buildTo}`, time: TIMEBOX.buildPhase, p: "A full system built in phases, each one live and useful on its own." },
  { h: "System care", price: `from ${RATES.retainerCare} a month`, time: "Monthly", p: "Monitoring, support, health reviews and a planned day of improvements each month." },
];

const WHERE = ["Job cards and field work", "Safety, health and compliance", "Contractor and supplier registers", "Assets and maintenance", "Approvals and handovers", "Reporting that builds itself"];

export default function BusinessSystemsPage() {
  return (
    <>
      <section className="k-shell ks-hero">
        <div>
          <Rise>
            <p className="k-mono k-mono--ember">Business systems</p>
            <h1 className="k-hero">
              The paper and the spreadsheets,
              <br />
              <span className="ks-hl">replaced.</span>
            </h1>
            <p className="k-lead">
              We build the systems that keep work moving: captured once, checked as it arrives, and reported without anyone
              chasing. Built by the group that has improved how organisations run since 1998.
            </p>
          </Rise>
          <Rise step={1}>
            <div className="ks-actions">
              <Link href="/contact" className="k-btn k-btn--solid">
                Get a quote
              </Link>
              <Link href="#fixed" className="k-btn k-btn--ghost">
                See fixed prices
              </Link>
            </div>
          </Rise>
        </div>
        <div className="ks-visual">
          <SystemsReadout />
        </div>
      </section>

      <section className="k-band k-hairline" id="fixed">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">Fixed scope, fixed price</p>
            <h2 className="k-title">Common problems, already priced.</h2>
            <p className="k-lead">The scope is drawn and the price is published. If it takes longer than planned, that is our risk.</p>
          </div>
          <ul className="ks-sys">
            {SYSTEMS.map((s) => (
              <li key={s.href}>
                <a href={s.url}>
                  <b>{s.name}</b>
                  <span>{s.summary}</span>
                  <span className="k-mono">{s.timebox}</span>
                  <span className="k-num">{s.price}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="ks-note">Prices exclude VAT. Each system has its full page on www.2ko.co.za.</p>
        </div>
      </section>

      <section className="k-band k-hairline">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">Where it helps</p>
            <h2 className="k-title">Wherever work repeats, breaks and matters.</h2>
          </div>
          <div className="ks-every">
            {WHERE.map((w) => (
              <div key={w}>
                <b>{w}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="k-band k-hairline">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">Bigger than the box</p>
            <h2 className="k-title">Start small, then build in phases.</h2>
            <p className="k-lead">{TERMS.postLaunchSupportDays} days of launch support are included with every build.</p>
          </div>
          <div className="ks-grid3">
            {BIGGER.map((b) => (
              <div key={b.h} className="ks-card">
                <h3>{b.h}</h3>
                <p>{b.p}</p>
                <div className="ks-card-foot">
                  <span>{b.time}</span>
                  <b>{b.price}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientStrip />

      <section className="k-band">
        <div className="k-shell">
          <div className="ks-cta-band">
            <h2 className="k-title">Tell us what keeps breaking.</h2>
            <p className="k-lead">We reply with what fits and a fixed price. Prefer to start with a review on site?</p>
            <div className="ks-actions">
              <Link href="/contact" className="k-btn k-btn--solid">
                Get a quote
              </Link>
              <a href={`${SITE_URL}/process-review`} className="k-btn k-btn--ghost">
                Half-day review, {RATES.review}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
