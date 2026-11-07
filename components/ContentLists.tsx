import Link from "next/link";
import type { Exploration, Firm } from "@/lib/content";

export function ExplorationItems({ items }: { items: Exploration[] }) {
  return items.map((e) => (
    <div key={e.slug} className="item">
      <h4>
        {e.hasBody ? <Link href={`/exploring/${e.slug}`}>{e.title}</Link> : e.title}
      </h4>
      <p className="meta">
        <span className={`tag ${e.status}`}>{e.status}</span>
      </p>
      <p>{e.why}</p>
      {e.proof && (
        <p className="stack">
          <a href={e.proof} rel="noopener noreferrer">
            {e.proofLabel ?? "Proof"} ↗
          </a>
        </p>
      )}
    </div>
  ));
}

export function FirmItems({ items }: { items: Firm[] }) {
  return items.map((f) => (
    <div key={f.slug} className="item">
      <h4>
        <a href={f.url} rel="noopener noreferrer">
          {f.name}
        </a>
      </h4>
      <p>{f.why}</p>
      {f.learn && <p className="stack">{f.learn}</p>}
    </div>
  ));
}
