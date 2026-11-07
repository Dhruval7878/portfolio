import type { Metadata } from "next";
import SubNav from "@/components/SubNav";
import { FirmItems } from "@/components/ContentLists";
import { getFirms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Firms — Dhruval",
  description:
    "Companies I respect, and the specific reason I picked each one.",
};

export default function FirmsPage() {
  const items = getFirms();
  return (
    <div className="wrap">
      <SubNav />
      <section className="page">
        <h1 className="page-title">Firms</h1>
        <p className="page-lede">
          Companies whose work I respect, and the specific reason for each.
        </p>
        {items.length ? (
          <FirmItems items={items} />
        ) : (
          <p className="stack">Nothing published yet.</p>
        )}
      </section>
    </div>
  );
}
