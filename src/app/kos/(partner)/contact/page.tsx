import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get a quote for a website, a business system or our tools, or talk to us about the partner programme.",
  alternates: { canonical: "/contact" },
};

const OPTIONS = [
  {
    h: "A website",
    p: "Send us your current site, or tell us about the business. We reply with the option that fits and a fixed price.",
    href: "mailto:contact@2ko.co.za?subject=Website%20quote",
    cta: "Email about a website",
  },
  {
    h: "A business system",
    p: "Tell us what keeps breaking: the spreadsheet, the paperwork, the chasing. We reply with what fits and a fixed price.",
    href: "mailto:contact@2ko.co.za?subject=Business%20system%20quote",
    cta: "Email about a system",
  },
  {
    h: "Selling our tools",
    p: "Agencies and consultants: the partner form is the quickest way in. We read every one and call you back.",
    href: "/apply",
    cta: "Become a partner",
  },
];

export default function ContactPage() {
  return (
    <section className="k-shell" style={{ paddingBlock: "clamp(56px, 8vw, 104px)" }}>
      <div className="ks-head">
        <p className="k-mono k-mono--ember">Contact</p>
        <h1 className="k-state" style={{ marginTop: 14 }}>
          Tell us what you need.
        </h1>
        <p className="k-lead">
          Email us at <a href="mailto:contact@2ko.co.za" className="k-link">contact@2ko.co.za</a>. A person reads every
          message.
        </p>
      </div>
      <div className="ks-grid3">
        {OPTIONS.map((o) =>
          o.href.startsWith("/") ? (
            <Link key={o.h} href={o.href} className="ks-card">
              <h3>{o.h}</h3>
              <p>{o.p}</p>
              <div className="ks-card-foot">
                <b>{o.cta}</b>
              </div>
            </Link>
          ) : (
            <a key={o.h} href={o.href} className="ks-card">
              <h3>{o.h}</h3>
              <p>{o.p}</p>
              <div className="ks-card-foot">
                <b>{o.cta}</b>
              </div>
            </a>
          ),
        )}
      </div>
    </section>
  );
}
