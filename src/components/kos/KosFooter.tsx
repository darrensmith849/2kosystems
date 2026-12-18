import Link from "next/link";

export default function KosFooter() {
  return (
    <footer className="ks-foot">
      <div className="k-shell ks-foot-in">
        <span>
          <span style={{ fontFamily: "var(--font-ko-mark)", color: "var(--warm)" }}>2KO</span> Systems · Websites, systems and tools.
          Part of the 2KO Group
        </span>
        <nav aria-label="Footer">
          <Link href="/website-design">Websites</Link>
          <Link href="/business-systems">Systems</Link>
          <Link href="/#tools">Tools</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="https://www.2ko.co.za">2KO Group</a>
        </nav>
      </div>
    </footer>
  );
}
