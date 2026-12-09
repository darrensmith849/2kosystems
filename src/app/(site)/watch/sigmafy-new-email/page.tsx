import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sending a new email from Sigmafy",
  description: "Walk-through: sending a first email from the Sigmafy Email Agent, with automatic follow-ups.",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * A short staff walk-through, asked for by Darren on 9 Dec 2026 for Barry:
 * New email in the Email Agent and the follow-ups that come with it.
 * Recorded on a local copy with made-up names; narrated by Cal's voice.
 *
 * Public but unlisted (Darren, 9 Dec 2026: a link Barry can just click and
 * watch, no sign-in): not in any menu or the sitemap, and noindex.
 */
export default function SigmafyNewEmailVideoPage() {
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Sigmafy how-to</p>
      <h1 className={styles.title}>Sending a new email from Sigmafy</h1>
      <p className={styles.lede}>
        How to email someone who has never written to us, and let Sigmafy chase them if they go quiet. About a minute and a quarter.
      </p>
      <video
        className={styles.video}
        src="/watch/sigmafy-new-email.mp4"
        poster="/watch/sigmafy-new-email.jpg"
        controls
        playsInline
        preload="metadata"
      />
      <ol className={styles.steps}>
        <li>Open the Email Agent in Sigmafy and click the pen-and-paper button at the top of the list.</li>
        <li>Fill in their email address, name and a subject. Leave Stream on Sales: that switches on the follow-ups.</li>
        <li>Write the message, or type one line and click Draft it. You can attach a quote or a file.</li>
        <li>Click Send. If they stay quiet, a follow-up is drafted for you to approve after 3 working days, and another 7 working days later.</li>
      </ol>
    </main>
  );
}
