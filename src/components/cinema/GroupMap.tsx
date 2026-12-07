import Photo from "@/components/cinema/Photo";
import TrackedLink from "@/components/cinema/TrackedLink";
import s from "./GroupMap.module.css";

/**
 * The 2KO group as a scene (group site brief, 7 December 2026): three panes
 * standing on a 2KO base plate, because 2KO founded and owns Six Sigma South
 * Africa (training) and Sigmafy (technology) and is itself the door for
 * company-wide programmes. Each pane is a door; hovering one brings it forward.
 */

export const SSSA_URL = "https://www.sixsigmasouthafrica.co.za/";

export default function GroupMap() {
  return (
    <div className={s.scene} aria-label="The 2KO group">
      <div className={s.stage}>
        <TrackedLink href={SSSA_URL} eventOffer="sssa from group scene" className={s.pane} data-tone="sssa" style={{ ["--i" as string]: 0 }}>
          <Photo src="/imagery/training/hero-v2.webp" sizes="260px" scrim="bottom" position="60% center" />
          <span className={s.edge} aria-hidden />
          <div className={s.body}>
            <small>Training</small>
            <b>Six Sigma South Africa</b>
            <span>Courses, trainers and certificates</span>
          </div>
        </TrackedLink>

        <div className={s.pane} data-tone="sigmafy" style={{ ["--i" as string]: 1 }}>
          <Photo src="/imagery/sigmafy/analysis-v1.webp" sizes="260px" scrim="bottom" position="30% center" />
          <span className={s.edge} aria-hidden />
          <div className={s.body}>
            <small>Technology</small>
            <b>Sigmafy</b>
            <div className={s.apps}>
              <TrackedLink href="/pricing/sigmafy" eventOffer="statistics from group scene" data-app="stats">Statistics</TrackedLink>
              <TrackedLink href="/pricing/sigmafy" eventOffer="platform from group scene" data-app="platform">Platform</TrackedLink>
            </div>
          </div>
        </div>

        <TrackedLink href="#companies" eventOffer="programme from group scene" className={s.pane} data-tone="programme" style={{ ["--i" as string]: 2 }}>
          <Photo src="/imagery/about/story-v1.webp" sizes="260px" scrim="bottom" position="40% center" />
          <span className={s.edge} aria-hidden />
          <div className={s.body}>
            <small>For companies</small>
            <b>The 2KO programme</b>
            <span>Both, under one contract</span>
          </div>
        </TrackedLink>
      </div>

      <div className={s.base}>
        <span className={s.dot} aria-hidden />
        <b>2KO</b>
        <span className={s.baseLine}>Founded and owns all three</span>
      </div>
    </div>
  );
}
