import TrackedLink from "@/components/cinema/TrackedLink";
import s from "./GroupMap.module.css";

/**
 * The 2KO group at a glance (group site brief, 7 December 2026): 2KO is the
 * holding company that founded and owns Six Sigma South Africa (training) and
 * Sigmafy (technology), and is itself the door for company-wide programmes.
 * Every block is a link to that door.
 */

export const SSSA_URL = "https://www.sixsigmasouthafrica.co.za/";

export default function GroupMap() {
  return (
    <div className={s.map} aria-label="The 2KO group">
      <div className={s.parent}>
        <span className={s.dot} aria-hidden />
        <div>
          <b>2KO</b>
          <small>The founding company</small>
        </div>
        <span className={s.owns}>Founded and owns</span>
      </div>

      <div className={s.branches} aria-hidden />

      <div className={s.children}>
        <TrackedLink href={SSSA_URL} eventOffer="sssa from group map" className={s.child} data-tone="sssa">
          <small>Training</small>
          <b>Six Sigma South Africa</b>
          <span>Courses, trainers and certificates</span>
          <i aria-hidden>↗</i>
        </TrackedLink>

        <div className={s.child} data-tone="sigmafy">
          <small>Technology</small>
          <b>Sigmafy</b>
          <div className={s.apps}>
            <TrackedLink href="/pricing/sigmafy" eventOffer="statistics from group map" data-app="stats">
              <b>Statistics</b>
              <span>The analysis apps</span>
            </TrackedLink>
            <TrackedLink href="/pricing/sigmafy" eventOffer="platform from group map" data-app="platform">
              <b>Platform</b>
              <span>Every belt, every project</span>
            </TrackedLink>
          </div>
        </div>

        <TrackedLink href="#companies" eventOffer="programme from group map" className={s.child} data-tone="programme">
          <small>For companies</small>
          <b>The 2KO programme</b>
          <span>Both, under one contract</span>
          <i aria-hidden>→</i>
        </TrackedLink>
      </div>
    </div>
  );
}
