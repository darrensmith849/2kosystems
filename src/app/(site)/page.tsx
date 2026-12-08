import type { Metadata } from "next";
import { completePageMetadata } from "@/lib/siteMetadata";
import Link from "next/link";
import ClientStrip from "@/components/cinema/ClientStrip";
import DoorChooser, { type Door } from "@/components/cinema/DoorChooser";
import GroupMap, { SSSA_URL } from "@/components/cinema/GroupMap";
import PageHero from "@/components/cinema/PageHero";
import Photo from "@/components/cinema/Photo";
import Rise from "@/components/cinema/Rise";
import TrackedLink from "@/components/cinema/TrackedLink";
import s from "./home.module.css";

/*
 * The home page tells the group story (docs/strategy/2ko-group-site-brief.md):
 * 2KO founded and owns Six Sigma South Africa (training) and Sigmafy
 * (technology), and is the door for company-wide programmes that need both.
 * Dates and totals still to be confirmed are marked `confirm`; they render as
 * visible "to confirm" placeholders until Darren supplies them.
 */

export const metadata: Metadata = completePageMetadata({
  title: "The company behind Six Sigma South Africa and Sigmafy",
  description:
    "2KO founded and owns Six Sigma South Africa, the training provider, and Sigmafy, the Lean Six Sigma platform and statistics software. Together they train your people, run their projects and prove the savings.",
  alternates: { canonical: "/" },
});

type Moment = { big: string; when: string; title: string; line: string; confirm?: boolean; now?: boolean };

const story: Moment[] = [
  { big: "20··", when: "Year to confirm", confirm: true, title: "Six Sigma South Africa opens", line: "2KO starts teaching Lean and Six Sigma to South African companies." },
  { big: "1,000s", when: "Total to confirm", confirm: true, title: "Thousands certified", line: "White to Black Belt, in classrooms, on site and online, across Africa." },
  { big: "20··", when: "Year to confirm", confirm: true, title: "We build Sigmafy", line: "So projects keep going after class, and every saving is measured." },
  { big: "2026", when: "This year", title: "Sigmafy splits in two", line: "The Platform for every belt and project. Statistics for the people who analyse the data." },
  { big: "7,000+", when: "Today", now: true, title: "People on Sigmafy, from 334 companies", line: "On Sigmafy since August 2022, learning, running projects and sitting exams." },
];

const doors: Door[] = [
  { tone: "sssa", who: "One person who wants a belt", where: "Six Sigma South Africa", line: "Open courses from White to Black Belt, accredited, in class or online.", cta: "See courses", href: SSSA_URL, offer: "sssa door", photo: "/imagery/training/workshop-v1.webp" },
  { tone: "stats", who: "A team that analyses data", where: "Sigmafy Statistics", line: "The statistics apps, with a video guide for every tool and an AI that picks the test.", cta: "Try Statistics", href: "/pricing/sigmafy", offer: "statistics door", photo: "/imagery/sigmafy/analysis-v1.webp" },
  { tone: "platform", who: "A company running its own programme", where: "Sigmafy Platform", line: "Every course, every belt and every project in one place, priced by people at a time.", cta: "See Platform pricing", href: "/pricing/sigmafy", offer: "platform door", photo: "/imagery/home/service-coordination-v1.webp" },
  { tone: "programme", who: "A large company that wants experts in the room", where: "The 2KO programme", line: "Sigmafy and our trainers together, under one contract, until the savings are real.", cta: "Plan a programme", href: "#companies", offer: "programme door", photo: "/imagery/home/professional-handoff-v1.webp" },
];

const lessons = [
  { sector: "A bank", logo: "Your bank", process: "Home-loan approval", measure: "11 days", unit: "from application to offer", question: "Where do the days go?" },
  { sector: "A mine", logo: "Your mine", process: "Haul-truck cycle", measure: "38 minutes", unit: "from shovel to crusher", question: "Where do the minutes go?" },
];

const contract = [
  { tone: "sssa", name: "Six Sigma South Africa", role: "The training", items: ["Trainers and Master Black Belts", "Your curriculum, built around your work", "Project coaching and sign-off", "Accredited certificates"] },
  { tone: "platform", name: "Sigmafy", role: "The technology", items: ["Every course, for everyone in the programme", "Guided projects with an AI coach", "Statistics for every project", "One view of every project and saving"] },
  { tone: "programme", name: "The 2KO programme", role: "One contract with 2KO", items: ["A programme lead", "The rollout plan, wave by wave", "Savings reported to your executives", "We stay until the projects are finished"] },
];

const sectors = [
  "Banking and insurance",
  "Telecoms and technology",
  "Contact centres",
  "Mining and minerals",
  "Manufacturing",
  "Logistics and distribution",
  "Agri-processing",
  "Professional services",
];

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="THE 2KO GROUP"
        title="We brought Six Sigma to South African companies. Then we built the software to run it."
        titleClass="max-w-[22ch] !text-[clamp(36px,3.6vw,56px)]"
        lead="2KO is the company behind Six Sigma South Africa and Sigmafy. We train your people, give them the tools, and stay with you until the projects are finished and the savings are real."
        ctas={[
          { href: "#companies", label: "Plan a programme", offer: "programme enquiry" },
          { href: SSSA_URL, label: "Just want a course?", ghost: true, offer: "sssa" },
        ]}
        aside={<GroupMap />}
      />

      <ClientStrip />

      {/* ---------- 01 The story so far ---------- */}
      <section className="k-band overflow-hidden">
        <div className="k-shell">
          <Rise><p className="k-mono k-mono--ember">01 — The story so far</p></Rise>
          <Rise step={1}><h2 className="k-title mt-8 max-w-[24ch]">First we taught it. Then we built the platform we wished we had.</h2></Rise>
          <ol className={s.timeline}>
            {story.map((moment, index) => (
              <Rise key={moment.title} step={(index % 3) as 0 | 1 | 2}>
                <li className={s.moment} data-now={moment.now || undefined}>
                  <span className={s.node} aria-hidden />
                  <p className={s.big} data-confirm={moment.confirm || undefined}>{moment.big}</p>
                  <p className={s.when} data-confirm={moment.confirm || undefined}>{moment.when}</p>
                  <h3>{moment.title}</h3>
                  <p className={s.momentLine}>{moment.line}</p>
                </li>
              </Rise>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Why Sigmafy exists ---------- */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden">
        <Rise variant="settle" className="absolute inset-0 -z-20">
          <Photo src="/imagery/home/improvement-team-v1.webp" sizes="100vw" scrim="bottom" position="center" />
        </Rise>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/45 via-transparent to-black/20" aria-hidden="true" />
        <div className="k-shell relative pb-20 pt-40">
          <Rise><p className="k-mono k-mono--ember">Why Sigmafy exists</p></Rise>
          <Rise step={1}><h2 className="k-state mt-8 max-w-[17ch]">Most training stops at the certificate. Ours keeps going.</h2></Rise>
          <Rise step={2}><p className="k-lead mt-8 max-w-[50ch]">For years we watched good people pass a course and go back to work exactly as before. So we built Sigmafy: the projects carry on after class, a coach checks every answer, and the savings are measured, not claimed.</p></Rise>
        </div>
      </section>

      {/* ---------- 02 Pick your door ---------- */}
      <section className="k-band k-band--2">
        <div className="k-shell">
          <Rise><p className="k-mono k-mono--ember">02 — Find your way in</p></Rise>
          <Rise step={1}><h2 className="k-title mt-8 max-w-[22ch]">One group. Four ways in.</h2></Rise>
          <DoorChooser doors={doors} />
        </div>
      </section>

      {/* ---------- 03 Built around your business ---------- */}
      <section className="k-band overflow-hidden">
        <div className="k-shell grid gap-14 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:items-center">
          <div>
            <Rise><p className="k-mono k-mono--ember">03 — Built around your business</p></Rise>
            <Rise step={1}><h2 className="k-title mt-8 max-w-[18ch]">Same method. Your work, your words, your logo.</h2></Rise>
            <Rise step={2}><p className="k-lead mt-7 max-w-[44ch]">Six Sigma South Africa writes your programme around your own processes in two to four weeks, and it runs on Sigmafy. Your people learn on problems they will recognise from Monday morning, so their first project is a real one.</p></Rise>
          </div>
          <Rise step={2}>
            <div className={s.lessons}>
              {lessons.map((lesson) => (
                <article key={lesson.sector} className={s.lesson}>
                  <header>
                    <span className={s.logo}>{lesson.logo}</span>
                    <span className={s.lessonTag}>Green Belt · Measure</span>
                  </header>
                  <p className={s.lessonKicker}>{lesson.process}</p>
                  <p className={s.lessonMeasure}><b className="k-num">{lesson.measure}</b> {lesson.unit}</p>
                  <h3>{lesson.question}</h3>
                  <ol className={s.lessonSteps}>
                    <li>Map every step</li>
                    <li>Time each one</li>
                    <li>Find the waiting</li>
                  </ol>
                  <p className={s.lessonFoot}>Written for {lesson.sector.toLowerCase()}</p>
                </article>
              ))}
            </div>
          </Rise>
        </div>
      </section>

      {/* ---------- 04 For companies: one contract ---------- */}
      <section id="companies" className="k-band k-band--2 scroll-mt-20">
        <div className="k-shell">
          <Rise><p className="k-mono k-mono--ember">04 — For companies</p></Rise>
          <Rise step={1}><h2 className="k-title mt-8 max-w-[24ch]">One contract. The training, the technology and the people.</h2></Rise>
          <Rise step={2}><p className="k-lead k-measure mt-7">For a company-wide programme you deal with 2KO once. We bring in Six Sigma South Africa for the training and coaching and Sigmafy for the platform, and we stay inside the programme until the projects are finished and the savings are signed off.</p></Rise>
          <div className={s.equation}>
            {contract.map((part, index) => (
              <Rise key={part.name} step={(index % 3) as 0 | 1 | 2} className={s.term}>
                {index > 0 && <span className={s.operator} aria-hidden>{index === 2 ? "=" : "+"}</span>}
                <article className={s.part} data-tone={part.tone}>
                  <p className={s.partRole}>{part.role}</p>
                  <h3>{part.name}</h3>
                  <ul>{part.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              </Rise>
            ))}
          </div>
          <Rise step={2}>
            <div className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedLink href="/contact?interest=training" eventOffer="programme enquiry" className="k-btn k-btn--solid">Plan a programme</TrackedLink>
              <Link href="/pricing/sigmafy" className="k-btn k-btn--ghost">See Sigmafy pricing</Link>
            </div>
          </Rise>
        </div>
      </section>

      {/* ---------- 05 Results ---------- */}
      <section id="results" className="k-band">
        <div className="k-shell grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(340px,.65fr)] lg:items-center">
          <div>
            <Rise><p className="k-mono">05 — Results on record</p></Rise>
            <Rise step={1}><h2 className="k-state mt-8 max-w-[18ch]">A result needs a baseline, a period and evidence.</h2></Rise>
            <Rise step={2}><p className="k-lead k-measure mt-8">We separate what we observed, what we calculated and what a client reported. Every published result states how it was measured and what else contributed.</p></Rise>
            <Rise step={3}><Link href="/results" className="k-link mt-9">Open the public evidence record →</Link></Rise>
          </div>
          <Rise step={2}>
            <aside className="h-impact-card">
              <div className="h-impact-card__glow" aria-hidden="true" />
              <p className="k-mono k-mono--ember">Cumulative group impact</p>
              <p className="h-impact-card__value">$5bn+</p>
              <h3>in combined client savings influenced through process improvement.</h3>
              <p className="h-impact-card__copy">This is a cumulative portfolio figure, not a single engagement. We use “influenced” deliberately: 2KO worked with client teams to produce the outcomes rather than claiming sole attribution.</p>
              <div className="h-impact-card__qualifiers" aria-label="Claim context">
                <span>Cumulative</span>
                <span>Shared contribution</span>
                <span>Client-level figures confidential</span>
              </div>
            </aside>
          </Rise>
        </div>
        <div className="k-shell mt-20 border-t border-[var(--hair)] pt-10">
          <Rise><p className="k-mono">Where we work</p></Rise>
          <Rise step={1} className="mt-6 flex flex-wrap gap-2.5">
            {sectors.map((sector) => <span key={sector} className="rounded-full border border-[var(--hair-2)] px-4 py-2 k-mono text-[var(--warm-70)]">{sector}</span>)}
          </Rise>
          <Rise step={2}><Link href="/sectors" className="k-link mt-8">See the sector fit</Link></Rise>
        </div>
      </section>

      {/* ---------- 06 The group ---------- */}
      <section className="k-band k-band--2">
        <div className="k-shell grid gap-14 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:items-start">
          <div>
            <Rise><p className="k-mono k-mono--ember">06 — Who we are</p></Rise>
            <Rise step={1}><h2 className="k-title mt-8 max-w-[20ch]">2KO is the company that owns both.</h2></Rise>
            <Rise step={2}><p className="k-lead mt-7 max-w-[46ch]">2KO founded Six Sigma South Africa and built Sigmafy. The same people who train your Green Belts wrote the software they work in, so the course and the platform never pull in different directions.</p></Rise>
            <Rise step={3}><Link href="/studio" className="k-link mt-8">About 2KO and our people →</Link></Rise>
          </div>
          <div className={s.family}>
            <Rise>
              <TrackedLink href={SSSA_URL} eventOffer="sssa site" className={s.member} data-tone="sssa">
                <p>Training provider</p>
                <h3>Six Sigma South Africa</h3>
                <span>sixsigmasouthafrica.co.za ↗</span>
              </TrackedLink>
            </Rise>
            <Rise step={1}>
              <TrackedLink href="https://sigmafy.co" eventOffer="sigmafy site" className={s.member} data-tone="platform">
                <p>Technology</p>
                <h3>Sigmafy</h3>
                <span>sigmafy.co ↗</span>
              </TrackedLink>
            </Rise>
          </div>
        </div>
      </section>

      {/* ---------- Close ---------- */}
      <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden">
        <Rise variant="settle" className="absolute inset-0 -z-20">
          <Photo src="/imagery/home/regional-close-v1.webp" sizes="100vw" scrim="bottom" position="center" />
        </Rise>
        <div className="k-shell relative pb-20 pt-44">
          <Rise><p className="k-mono k-mono--ember">Start</p></Rise>
          <Rise step={1}><h2 className="k-state mt-8 max-w-[16ch]">Tell us how many people you want to grow.</h2></Rise>
          <Rise step={2}><p className="k-lead mt-9 max-w-[52ch]">Ten people or ten thousand, we will plan the training, the platform and the first projects with you, and show you how the results will be measured.</p></Rise>
          <Rise step={3}>
            <div className="mt-11 flex flex-col gap-3 sm:flex-row">
              <TrackedLink href="/contact?interest=training" eventOffer="programme enquiry" className="k-btn k-btn--solid">Plan a programme</TrackedLink>
              <TrackedLink href={SSSA_URL} eventOffer="sssa" className="k-btn k-btn--ghost">See courses</TrackedLink>
            </div>
          </Rise>
        </div>
      </section>
    </>
  );
}
