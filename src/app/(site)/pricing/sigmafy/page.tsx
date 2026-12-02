import type { Metadata } from "next";
import SigmafyOfferLadder from "@/components/cinema/SigmafyOfferLadder";

/**
 * How Sigmafy is sold: Statistics inside the Platform, with 2KO coaching on
 * top. Under review, so it is reachable only by its link: not in the menus,
 * the sitemap or the pricing tabs, and search engines are asked not to index it.
 */
export const metadata: Metadata = {
  title: "Sigmafy pricing",
  description: "Sigmafy Statistics, the Sigmafy Platform for your own Lean Six Sigma programme, and 2KO coaching on top.",
  robots: { index: false, follow: false, nocache: true },
};

export default function SigmafyPricingPage() {
  return <SigmafyOfferLadder />;
}
