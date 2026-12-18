import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Rise from "@/components/cinema/Rise";
import ClientStrip from "@/components/cinema/ClientStrip";
import { WEB_TIERS } from "@/lib/websites";
import { RATES, TERMS } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Website design",
  description: `Business websites from ${RATES.siteLaunch}, written for you, fast on any phone and yours outright. Fixed prices, published up front.`,
  alternates: { canonical: "/website-design" },
};

/* Same tiers, prices and examples as 2ko.co.za/websites (one source in
   lib/websites.ts), told the 2KO Systems way. */

const EVERY = [
  ["Yours outright", "Design, code, content and domain. No platform holding it hostage."],
  ["Written for you", "We write the words. No template with your name dropped in."],
  ["Fast on any phone", "Most visitors are on a phone. Speed is built in, not added later."],
  ["Found on Google", "Set up so Google can read it properly from day one."],
  ["Accessible and legal", "Readable contrast, keyboard friendly, and a privacy policy that fits POPIA."],
  ["Handed over", "Logins, a walkthrough, and you can edit your own content."],
];

const CARE = [
  { name: "Care", price: RATES.careBasic, line: "Hosting, security, backups and a person who answers." },
  { name: "Care+", price: RATES.carePlus, line: "Everything in Care, plus an hour of our time each month." },
  { name: "Partner", price: RATES.carePartner, line: "Four hours a month and the same person every time." },
];

export default function WebsiteDesignPage() {
  return (
    <>
      <section className="k-shell ks-page-hero">
        <Rise>
          <p className="k-mono k-mono--ember">Website design</p>
          <h1 className="k-hero">
            A website that
            <br />
            <span className="ks-hl">brings in work.</span>
          </h1>
          <p className="k-lead">
            Four options with the price and the timeline on the page. Pick one, or tell us about the business and we will
            say which fits.
          </p>
          <div className="ks-actions">
            <Link href="/contact" className="k-btn k-btn--solid">
              Get a quote
            </Link>
            <Link href="#examples" className="k-btn k-btn--ghost">
              See sites we built
            </Link>
          </div>
        </Rise>
      </section>

      <section className="k-band k-hairline">
        <div className="k-shell ks-tier-list">
          {WEB_TIERS.map((t) => (
            <article key={t.slug} id={t.slug} className="ks-tier-full" data-featured={t.featured || undefined}>
              <div>
                {t.featured ? <span className="ks-tag">Most chosen</span> : null}
                <h2 className="k-title">{t.name}</h2>
                <p className="ks-tier-line">{t.line}</p>
                <p className="ks-tier-for">{t.for}</p>
                <div className="ks-tier-meta">
                  <span className="k-num">{t.price}</span>
                  <span>{t.time}</span>
                </div>
              </div>
              <ul className="ks-list">
                {t.has.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
          <p className="ks-note">Prices exclude VAT. Fixed against the scope agreed at the start.</p>
        </div>
      </section>

      <section className="k-band k-hairline" id="examples">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">Sites we built</p>
            <h2 className="k-title">Live now. Click any one.</h2>
          </div>
          <div className="ks-shots">
            {WEB_TIERS.flatMap((t) => t.examples).map((e) => (
              <a key={e.shot} href={e.url} target="_blank" rel="noopener noreferrer" className="ks-shot">
                <Image src={`/work/${e.shot}.webp`} alt={`${e.name} website`} width={760} height={475} sizes="(min-width: 900px) 33vw, 100vw" />
                <span>
                  <b>{e.name}</b>
                  <small>{e.line}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="k-band k-hairline">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">Every site</p>
            <h2 className="k-title">What you get, whichever you pick.</h2>
          </div>
          <div className="ks-every">
            {EVERY.map(([h, p]) => (
              <div key={h}>
                <b>{h}</b>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="k-band k-hairline">
        <div className="k-shell">
          <div className="ks-head">
            <p className="k-mono k-mono--ember">After launch</p>
            <h2 className="k-title">Looked after, if you want it.</h2>
            <p className="k-lead">
              {TERMS.postLaunchSupportDays} days of support are included. After that a care plan is optional: the site is
              yours either way.
            </p>
          </div>
          <div className="ks-grid3">
            {CARE.map((c) => (
              <div key={c.name} className="ks-card">
                <h3>{c.name}</h3>
                <p>{c.line}</p>
                <div className="ks-card-foot">
                  <span>a month, ex VAT</span>
                  <b>{c.price}</b>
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
            <h2 className="k-title">Send us your current site.</h2>
            <p className="k-lead">Or tell us about the business. We reply with the option that fits and a fixed price.</p>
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
