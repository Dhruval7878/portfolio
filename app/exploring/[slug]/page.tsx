import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubNav from "@/components/SubNav";
import { getExplorations } from "@/lib/content";

// Static export: only the notes that exist at build time get a page.
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getExplorations()
    .filter((e) => e.hasBody)
    .map((e) => ({ slug: e.slug }));
  // `output: "export"` fails the build on an empty list. "_none" can never be
  // a real slug (slugify strips underscores) and renders as a 404.
  return slugs.length ? slugs : [{ slug: "_none" }];
}

function find(slug: string) {
  return getExplorations().find((e) => e.slug === slug && e.hasBody);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const e = find(slug);
  if (!e) return {};
  return { title: `${e.title} — Dhruval`, description: e.why };
}

export default async function ExplorationNote({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const e = find(slug);
  if (!e) notFound();

  return (
    <div className="wrap">
      <SubNav />
      <article className="page">
        <p className="meta">
          <span className={`tag ${e.status}`}>{e.status}</span>
          {e.updated && <span className="stack"> · updated {e.updated}</span>}
        </p>
        <h1 className="page-title">{e.title}</h1>
        <p className="page-lede">{e.why}</p>
        {e.proof && (
          <p className="stack">
            <a href={e.proof} rel="noopener noreferrer">
              {e.proofLabel ?? "Proof"} ↗
            </a>
          </p>
        )}
        <div className="note" dangerouslySetInnerHTML={{ __html: e.html }} />
        <p className="stack">
          <Link href="/exploring">← All explorations</Link>
        </p>
      </article>
    </div>
  );
}
