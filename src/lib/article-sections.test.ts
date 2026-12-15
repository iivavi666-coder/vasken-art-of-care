import { describe, expect, it } from "vitest";
import { readingMinutes, splitArticle } from "./article-sections";

describe("splitArticle", () => {
  it("cuts at each top-level heading and keeps the opening as its own part", () => {
    const parts = splitArticle("<p>Hello</p><h2>One &amp; only</h2><p>a</p><h2>Two</h2><p>b</p>");
    expect(parts.map((p) => p.title)).toEqual([null, "One & only", "Two"]);
    expect(parts.map((p) => p.id)).toEqual(["chapter-1", "chapter-2", "chapter-3"]);
    expect(parts[1]?.html).toBe("<h2>One &amp; only</h2><p>a</p>");
  });

  it("does not cut at a heading inside a card", () => {
    const parts = splitArticle(
      '<p>Intro</p><aside class="short"><h2>The short version</h2><ul><li>x</li></ul></aside><h2>Real</h2><p>b</p>',
    );
    expect(parts.map((p) => p.title)).toEqual([null, "Real"]);
    expect(parts[0]?.html).toContain("The short version");
  });

  it("returns the whole body as one part when there are no headings", () => {
    expect(splitArticle("<p>Only text</p>")).toEqual([
      { id: "chapter-1", title: null, html: "<p>Only text</p>" },
    ]);
    expect(splitArticle("")).toEqual([]);
  });
});

describe("readingMinutes", () => {
  it("rounds to whole minutes at 220 words a minute, with a one-minute floor", () => {
    expect(readingMinutes("<p>short</p>")).toBe(1);
    expect(readingMinutes(`<p>${"word ".repeat(660)}</p>`)).toBe(3);
  });
});
