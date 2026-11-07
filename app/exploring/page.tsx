import type { Metadata } from "next";
import SubNav from "@/components/SubNav";
import { ExplorationItems } from "@/components/ContentLists";
import { getExplorations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Exploring — Dhruval",
  description:
    "Things I'm learning and building on my own, each with something to show for it.",
};

export default function ExploringPage() {
  const items = getExplorations();
  return (
    <div className="wrap">
      <SubNav />
      <section className="page">
        <h1 className="page-title">Exploring</h1>
        <p className="page-lede">
          Things I&apos;m digging into on my own. Each one links to something
          real, or says plainly that it doesn&apos;t yet.
        </p>
        {items.length ? (
          <ExplorationItems items={items} />
        ) : (
          <p className="stack">Nothing published yet.</p>
        )}
      </section>
    </div>
  );
}
