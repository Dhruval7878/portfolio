import Link from "next/link";

export default function SubNav() {
  return (
    <nav className="nav" aria-label="Site">
      <div className="nav-links">
        <Link href="/">← Home</Link>
        <Link href="/exploring">Exploring</Link>
        <Link href="/firms">Firms</Link>
      </div>
    </nav>
  );
}
