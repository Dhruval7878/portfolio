import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Markdown-backed content, written in Obsidian and read at build time.
 *
 *   content/exploring/*.md   -> /exploring and /exploring/[slug]
 *   content/firms/*.md       -> /firms
 *
 * A note is only published when its frontmatter has `publish: true`.
 * Files starting with "_" (e.g. _template.md) are always ignored.
 */

export const STATUSES = ["exploring", "building", "shipped"] as const;
export type Status = (typeof STATUSES)[number];

type Base = {
  slug: string;
  html: string;
  hasBody: boolean;
  order: number;
  updated?: string;
};

export type Exploration = Base & {
  title: string;
  why: string;
  status: Status;
  proof?: string;
  proofLabel?: string;
};

export type Firm = Base & {
  name: string;
  url: string;
  why: string;
  learn?: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function slugify(file: string): string {
  return file
    .replace(/\.md$/i, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function str(
  data: Record<string, unknown>,
  key: string,
  file: string,
  required: boolean,
): string | undefined {
  const v = data[key];
  if (v === undefined || v === null || v === "") {
    if (required) throw new Error(`${file}: frontmatter "${key}" is required`);
    return undefined;
  }
  if (typeof v !== "string") {
    throw new Error(`${file}: frontmatter "${key}" must be text`);
  }
  return v.trim();
}

function httpUrl(
  data: Record<string, unknown>,
  key: string,
  file: string,
  required: boolean,
): string | undefined {
  const v = str(data, key, file, required);
  if (v === undefined) return undefined;
  if (!/^https?:\/\//i.test(v)) {
    throw new Error(`${file}: "${key}" must start with http:// or https://`);
  }
  return v;
}

function dateStr(v: unknown): string | undefined {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === "string" && v.trim()) return v.trim().slice(0, 10);
  return undefined;
}

/** Make Obsidian-flavoured markdown safe for a plain markdown renderer. */
function cleanObsidian(md: string, knownSlugs: Set<string>): string {
  return (
    md
      // %% comments %%
      .replace(/%%[\s\S]*?%%/g, "")
      // ![[embeds]] are not copied to the site, so drop them
      .replace(/!\[\[[^\]]*\]\]/g, "")
      // [[Note|alias]] and [[Note]]; link only to published notes
      .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_m, target, alias) => {
        const label = (alias ?? target).trim();
        const slug = slugify(String(target));
        return knownSlugs.has(slug) ? `[${label}](/exploring/${slug})` : label;
      })
  );
}

type Raw = { slug: string; file: string; data: Record<string, unknown>; body: string };

function readDir(kind: string): Raw[] {
  const dir = path.join(CONTENT_DIR, kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith(".md") && !f.startsWith("_"))
    .map((f) => {
      const parsed = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return {
        slug: slugify(f),
        file: `content/${kind}/${f}`,
        data: parsed.data as Record<string, unknown>,
        body: parsed.content,
      };
    })
    .filter((r) => r.data.publish === true);
}

function sortEntries<T extends Base>(list: T[]): T[] {
  return list.sort(
    (a, b) =>
      a.order - b.order || (b.updated ?? "").localeCompare(a.updated ?? ""),
  );
}

function render(body: string, known: Set<string>): { html: string; hasBody: boolean } {
  const cleaned = cleanObsidian(body, known).trim();
  return {
    html: cleaned ? (marked.parse(cleaned, { async: false }) as string) : "",
    hasBody: cleaned.length > 0,
  };
}

export function getExplorations(): Exploration[] {
  const raws = readDir("exploring");
  const known = new Set(raws.map((r) => r.slug));
  return sortEntries(
    raws.map((r) => {
      const status = str(r.data, "status", r.file, true) as Status;
      if (!STATUSES.includes(status)) {
        throw new Error(
          `${r.file}: status must be one of ${STATUSES.join(", ")} (got "${status}")`,
        );
      }
      return {
        slug: r.slug,
        title: str(r.data, "title", r.file, true)!,
        why: str(r.data, "why", r.file, true)!,
        status,
        proof: httpUrl(r.data, "proof", r.file, false),
        proofLabel: str(r.data, "proofLabel", r.file, false),
        order: typeof r.data.order === "number" ? r.data.order : 100,
        updated: dateStr(r.data.updated),
        ...render(r.body, known),
      };
    }),
  );
}

export function getFirms(): Firm[] {
  const raws = readDir("firms");
  const known = new Set(getExplorations().map((e) => e.slug));
  return sortEntries(
    raws.map((r) => ({
      slug: r.slug,
      name: str(r.data, "name", r.file, true)!,
      url: httpUrl(r.data, "url", r.file, true)!,
      why: str(r.data, "why", r.file, true)!,
      learn: str(r.data, "learn", r.file, false),
      order: typeof r.data.order === "number" ? r.data.order : 100,
      updated: dateStr(r.data.updated),
      ...render(r.body, known),
    })),
  );
}
