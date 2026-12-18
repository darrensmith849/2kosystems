"use client";

import { useSequence } from "./useSequence";

/* A live operations log: work captured in the field, checked as it arrives,
   and the exceptions caught before they reach a report. Sample data. */

const EVENTS = [
  { t: "07:12", what: "Job card 4471 captured on site", tone: "good" },
  { t: "07:12", what: "Photo attached and location checked", tone: "good" },
  { t: "07:14", what: "Meter reading out of range, sent back", tone: "warn" },
  { t: "07:15", what: "Reading corrected and accepted", tone: "good" },
  { t: "07:31", what: "Contractor induction expired, access held", tone: "warn" },
  { t: "07:40", what: "Supervisor signed off job 4471", tone: "good" },
];

export default function SystemsReadout() {
  const { ref, step } = useSequence(EVENTS.map((_, i) => (i === 0 ? 800 : 1200)), 3600);
  const shown = Math.min(EVENTS.length, step);
  const caught = EVENTS.slice(0, shown).filter((e) => e.tone === "warn").length;

  return (
    <div ref={ref} className="ks-console ks-readout" role="img" aria-label="Sample operations log: work captured on site, checked as it arrives, with problems caught and fixed">
      <div className="ks-console-bar">
        <span className="ks-avatar">S</span>
        <b>Operations log</b>
        <small>Sample data</small>
      </div>
      <div className="ks-studio-kpis">
        <div>
          <small>Captured today</small>
          <b className="k-num">{shown}</b>
        </div>
        <div>
          <small>Problems caught</small>
          <b className="k-num ks-warn">{caught}</b>
        </div>
      </div>
      <ul className="ks-readout-list">
        {EVENTS.map((e, i) => (
          <li key={i} data-on={shown > i} data-tone={e.tone}>
            <span className="k-mono">{e.t}</span>
            <span>{e.what}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
