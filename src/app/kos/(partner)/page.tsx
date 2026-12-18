import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Rise from "@/components/cinema/Rise";
import ClientStrip from "@/components/cinema/ClientStrip";
import StudioConsole from "@/components/kos/StudioConsole";
import { WEB_TIERS } from "@/lib/websites";
import { PRODUCTS } from "@/lib/kos/catalogue";
import { GROUP_FACTS, SERVICES, SYSTEMS } from "@/lib/kos/services";
import { RATES, TERMS } from "@/lib/pricing";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* The 2kosystems.com home. 2KO Systems is the building arm of the 2KO Group:
   websites, business systems and small-business tools, with the partner
   programme as one of the things we do rather than the whole story. */

const EXAMPLES = WEB_TIERS.flatMap((t) => t.examples.map((e) => ({ ...e, tier: t.name }))).slice(0, 6);

const STEPS = [
  { h: "A short call", p: "You tell us what the business needs. We tell you honestly what fits, and what it costs." },
  { h: "A fixed price", p: "The price is agreed before we start. If we estimate badly, that is ours to absorb." },
  { h: "See it working", p: "You get a working preview early, so decisions are made on the real thing." },
  { h: "Live, and looked after", p: `It goes live on your own domain, with ${TERMS.postLaunchSupportDays} days of support included.` },
];

export default function KosHome() {
  return (
    <>
      <section className="k-shell ks-hero ks-hero--home">
        <div>
          <Rise>
            <p className="k-mono k-mono--ember">2KO Systems · part of the 2KO Group</p>
            <h1 className="k-hero">
              Websites, systems
              <br />
              <span className="ks-hl">and tools that run a business.</span>
            </h1>
            <p className="k-lead">
              We design and build websites that bring in work, business systems that replace paper and spreadsheets, and
              simple tools that answer customers and fill the diary. Fixed prices, published up front.
            </p>
          </Rise>
          <Rise step={1}>
            <div className="ks-actions">
              <Link href="/contact" className="k-btn k-btn--solid">
                Get a quote
              </Link>
              <Link href="#services" className="k-btn k-btn--ghost">
                See what we do
              </Link>
            </div>
            <p className="ks-note">Websites from {RATES.siteLaunch}. Every price is on this site.</p>
          </Rise>
        </div>
        <div className="ks-visual">
          <StudioConsole />
        </div>
      </section>

      <div className="k-shell">
        <ul className="ks-facts-strip">
          {GROUP_FACTS.map((f) => (
            <li key={f.b}>
              <b>{f.b}</b>
              <span>{f.s}</span>
            </li>
          ))}
        </ul>
        <p className="ks-src">Figures for the 2KO Group, as published on www.2ko.co.za.</p>
      </div>

      <section className="k-band" id="services">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">What we do</p>
            <h2 className="k-title">Four ways we help a business run better.</h2>
          </div>
          <div className="ks-svc">
            {SERVICES.map((s, i) => (
              <Rise key={s.key} step={(i % 3) as 0 | 1 | 2}>
                <Link href={s.href} className="ks-card ks-svc-card">
                  <span className="ks-svc-n k-mono">0{i + 1}</span>
                  <h3>{s.name}</h3>
                  <p>{s.line}</p>
                  <div className="ks-card-foot">
                    <span>{s.time}</span>
                    {s.from ? (
                      <span>
                        from <b>{s.from}</b>
                      </span>
                    ) : (
                      <span className="ks-svc-go">Have a look</span>
                    )}
                  </div>
                </Link>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      <section className="k-band k-hairline">
        <div className="k-shell">
          <div className="ks-row-head">
            <div className="ks-head">
              <p className="k-mono k-mono--ember">Websites</p>
              <h2 className="k-title">Priced up front. Live in weeks, not months.</h2>
              <p className="k-lead">Written for you, fast on any phone, found on Google, and yours outright.</p>
            </div>
            <Link href="/website-design" className="k-btn k-btn--ghost">
              All website options
            </Link>
          </div>
          <div className="ks-tiers">
            {WEB_TIERS.map((t) => (
              <Link key={t.slug} href={`/website-design#${t.slug}`} className="ks-tier" data-featured={t.featured || undefined}>
                <span className="ks-tier-name">{t.name}</span>
                <span className="ks-tier-price k-num">{t.price}</span>
                <span className="ks-tier-time">{t.time}</span>
                <span className="ks-tier-line">{t.line}</span>
              </Link>
            ))}
          </div>
          <div className="ks-shots">
            {EXAMPLES.map((e) => (
              <a key={e.shot} href={e.url} target="_blank" rel="noopener noreferrer" className="ks-shot">
                <Image src={`/work/${e.shot}.webp`} alt={`${e.name} website`} width={760} height={475} sizes="(min-width: 900px) 33vw, 100vw" />
                <span>
                  <b>{e.name}</b>
                  <small>{e.domain}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="k-band k-hairline">
        <div className="k-shell">
          <div className="ks-row-head">
            <div className="ks-head">
              <p className="k-mono k-mono--ember">Business systems</p>
              <h2 className="k-title">The paper, the spreadsheets and the chasing, replaced.</h2>
              <p className="k-lead">
                Common problems have a fixed scope and a published price. Anything bigger is built in phases, with launch
                support included.
              </p>
            </div>
            <Link href="/business-systems" className="k-btn k-btn--ghost">
              All systems
            </Link>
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
        </div>
      </section>

      <section className="k-band k-hairline" id="tools">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">Tools for small businesses</p>
            <h2 className="k-title">Answer every customer. Fill the diary.</h2>
            <p className="k-lead">Monthly tools that work with your website, or without one.</p>
          </div>
          <div className="ks-grid3">
            {PRODUCTS.map((p) => (
              <Link key={p.key} href={`/${p.key}`} className="ks-card">
                <span className="ks-tag">{p.status}</span>
                <h3>{p.name}</h3>
                <p>{p.client.title}</p>
                <div className="ks-card-foot">
                  <span>See how it works</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="ks-free">
            <b>Run an agency or consultancy?</b>
            <span>Sell these tools to your own clients, under your own name.</span>
            <Link href="/partners" className="k-link">
              The partner programme
            </Link>
          </div>
        </div>
      </section>

      <ClientStrip />

      <section className="k-band">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">How we work</p>
            <h2 className="k-title">No surprises, start to finish.</h2>
          </div>
          <ol className="ks-steps ks-steps--4">
            {STEPS.map((s) => (
              <li key={s.h}>
                <b>{s.h}</b>
                <span>{s.p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-band">
        <div className="k-shell">
          <div className="ks-cta-band">
            <h2 className="k-title">Tell us what you need.</h2>
            <p className="k-lead">A website, a system or both. We reply with what fits and a fixed price.</p>
            <div className="ks-actions">
              <Link href="/contact" className="k-btn k-btn--solid">
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
