import type { Metadata } from "next";
import Link from "next/link";

/**
 * A private video page for one prospect. Reachable only by its link: not in the
 * menus or the sitemap, and search engines are asked not to index it.
 */
export const metadata: Metadata = {
  title: "Sigmafy for Continental",
  description: "A short look at how Sigmafy could work for Continental, and the three ways we can work together.",
  robots: { index: false, follow: false, nocache: true },
};

export default function SigmafyForContinentalPage() {
  return (
    <section className="k-band">
      <div className="k-shell flex flex-col gap-10">
        <div className="flex flex-col gap-5">
          <p className="k-mono k-mono--ember">Sigmafy · 3 minutes</p>
          <h1 className="k-title max-w-[20ch]">Sigmafy for Continental</h1>
          <p className="k-lead max-w-[62ch]">
            How Sigmafy could work for Continental, and the three ways we can work together: Statistics, the Platform and Guided Deployment.
          </p>
        </div>
        <video
          className="w-full max-w-[1040px] rounded-[22px] border border-[var(--hair)] bg-black"
          src="/video/sigmafy-for-continental.mp4"
          poster="/media/sigmafy-for-continental.jpg"
          controls
          playsInline
          preload="metadata"
        />
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/contact" className="k-btn k-btn--solid">Book a short call</Link>
          <p className="k-sm">The factory scenes are AI-generated illustrations, made for this video.</p>
        </div>
      </div>
    </section>
  );
}
