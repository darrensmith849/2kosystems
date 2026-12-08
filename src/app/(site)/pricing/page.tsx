import type { Metadata } from "next";
import SigmafyOfferLadder from "@/components/cinema/SigmafyOfferLadder";
import { completePageMetadata } from "@/lib/siteMetadata";

export const metadata: Metadata = completePageMetadata({
  title: "Pricing — Sigmafy Statistics, Platform and Guided Deployment",
  description: "Sigmafy pricing in rand: Statistics on its own, the full Platform for your company from one price per person, 2KO coaching on top, and a plan for one person learning alone.",
  alternates: { canonical: "/pricing" },
});

/** One pricing page: everything 2KO sells is priced through Sigmafy (8 December 2026). */
export default function PricingPage() {
  return <SigmafyOfferLadder />;
}
