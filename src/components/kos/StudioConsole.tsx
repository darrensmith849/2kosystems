"use client";

import { useSequence } from "./useSequence";

/* The home page's hero: one console that cycles through three things we
   build. A website bringing in enquiries, a booking diary filling up, and a
   job-card system moving work to done. All sample data, and labelled so. */

const PER = 5;

const ENQUIRIES = [
  { name: "Thandi M.", what: "Asked for a quote", via: "Google" },
  { name: "Pieter V.", what: "Booked Saturday, 10:00", via: "WhatsApp" },
  { name: "Aisha K.", what: "Asked about prices", via: "Maps" },
  { name: "Grant L.", what: "Booked Monday, 14:30", via: "Website" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const SLOTS = ["08:00", "10:00", "12:00", "14:00"];
const BOOKED: [number, number, string][] = [
  [0, 1, "Naidoo"],
  [2, 0, "Botha"],
  [4, 2, "Pillay"],
  [1, 3, "Jacobs"],
  [3, 1, "Mokoena"],
];

const JOBS = ["Job 4471 · Pump service", "Job 4472 · Conveyor belt", "Job 4473 · Lighting fault"];
const COLS = ["Logged", "In progress", "Done"];

const TABS = ["Website", "Bookings", "Systems"];

export default function StudioConsole() {
  const { ref, step } = useSequence([...Array(PER * TABS.length)].map((_, i) => (i % PER === 0 ? 700 : 1100)), 2600);
  const scene = Math.min(TABS.length - 1, Math.floor(step / PER));
  const at = step >= PER * TABS.length ? PER : step - scene * PER;

  return (
    <div ref={ref} className="ks-console ks-studio" role="img" aria-label="Sample dashboards: website enquiries arriving, a booking diary filling up, and job cards moving to done">
      <div className="ks-console-bar">
        <span className="ks-avatar">Y</span>
        <b>Your business</b>
        <small>Sample data</small>
      </div>
      <div className="ks-studio-tabs" aria-hidden="true">
        {TABS.map((t, i) => (
          <span key={t} data-on={i === scene}>
            {t}
          </span>
        ))}
      </div>

      {scene === 0 && (
        <div className="ks-studio-pane">
          <div className="ks-studio-kpis">
            <div>
              <small>Visitors this month</small>
              <b className="k-num">{(4200 + at * 153).toLocaleString("en-US")}</b>
            </div>
            <div>
              <small>Enquiries</small>
              <b className="k-num">{118 + Math.min(at, ENQUIRIES.length)}</b>
            </div>
          </div>
          <ul className="ks-console-list">
            {ENQUIRIES.map((e, i) => (
              <li key={e.name} data-on={at > i}>
                <span className="ks-console-name">
                  <b>{e.name}</b>
                  <small>{e.what}</small>
                </span>
                <span className="ks-studio-via">{e.via}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {scene === 1 && (
        <div className="ks-studio-pane">
          <div className="ks-studio-cal">
            <span />
            {DAYS.map((d) => (
              <span key={d} className="ks-studio-day">
                {d}
              </span>
            ))}
            {SLOTS.map((s, r) => (
              <div key={s} className="ks-studio-row">
                <span className="ks-studio-time">{s}</span>
                {DAYS.map((d, c) => {
                  const k = BOOKED.findIndex(([bc, br]) => bc === c && br === r);
                  const on = k >= 0 && at > k;
                  return (
                    <span key={d} className="ks-studio-slot" data-on={on}>
                      {on ? BOOKED[k][2] : ""}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="ks-studio-foot">
            Booked online this week <b className="k-num">{Math.min(at, BOOKED.length)}</b>
          </p>
        </div>
      )}

      {scene === 2 && (
        <div className="ks-studio-pane">
          <div className="ks-studio-board">
            {COLS.map((col, c) => (
              <div key={col}>
                <small>{col}</small>
                {JOBS.map((job, j) => {
                  const stage = Math.max(0, Math.min(2, at - j));
                  return stage === c ? (
                    <span key={job} className="ks-studio-job" data-done={c === 2}>
                      {job}
                    </span>
                  ) : null;
                })}
              </div>
            ))}
          </div>
          <p className="ks-studio-foot">
            Closed today <b className="k-num">{JOBS.filter((_, j) => at - j >= 2).length}</b>
          </p>
        </div>
      )}
    </div>
  );
}
