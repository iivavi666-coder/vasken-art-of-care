import { sanitizeArticleHtml } from "./article-html";

// Article bodies arrive as one HTML string. The reading page shows each chapter in its own
// panel with a chapter index beside it, so the body is cut at its top-level h2 headings.
export type ArticleSection = {
  /** Anchor the chapter index links to. */
  id: string;
  /** Heading text, or null for the opening that comes before the first heading. */
  title: string | null;
  html: string;
};

const BLOCK_OR_H2 =
  /<(\/?)(aside|section|div|figure|details|blockquote|table|ul|ol|article|nav|header|footer)\b[^>]*>|<h2\b[^>]*>/gi;

const ENTITIES: Record<string, string> = {
  amp: "&",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "’",
  lsquo: "‘",
  ldquo: "“",
  rdquo: "”",
  ndash: "–",
  mdash: "—",
};

function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&([a-z]+);/gi, (whole, name: string) => ENTITIES[name.toLowerCase()] ?? whole)
    .replace(/\s+/g, " ")
    .trim();
}

/** Cuts an article at headings that are not inside another block, such as a summary card. */
export function splitArticle(html: string): ArticleSection[] {
  // Sanitize the whole document before cutting it: old rows and future deliveries are safe.
  html = sanitizeArticleHtml(html);
  const cuts: number[] = [];
  let depth = 0;
  for (const match of html.matchAll(BLOCK_OR_H2)) {
    const name = match[2];
    if (!name) {
      if (depth === 0) cuts.push(match.index);
    } else if (match[1]) {
      depth = Math.max(0, depth - 1);
    } else {
      depth += 1;
    }
  }
  const starts = [0, ...cuts];
  const sections: ArticleSection[] = [];
  starts.forEach((start, i) => {
    const chunk = html.slice(start, starts[i + 1] ?? html.length).trim();
    if (!chunk) return;
    const heading = i === 0 ? null : /<h2\b[^>]*>([\s\S]*?)<\/h2>/i.exec(chunk);
    sections.push({
      id: `chapter-${sections.length + 1}`,
      title: heading?.[1] ? plainText(heading[1]) : null,
      html: chunk,
    });
  });
  return sections;
}

/** An article's words without markup, for answering questions about it. */
export function articleText(html: string): string {
  return plainText(sanitizeArticleHtml(html).replace(/</g, " <"));
}

/** Whole minutes an article takes to read, never less than one. */
export function readingMinutes(html: string): number {
  const words = plainText(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
