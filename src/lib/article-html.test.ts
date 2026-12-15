import { describe, expect, it } from "vitest";
import { sanitizeArticleHtml } from "./article-html";
import { splitArticle } from "./article-sections";

describe("article HTML safety", () => {
  it("removes executable markup before any article panel is returned", () => {
    const html = `<p>Opening</p><script>alert(1)</script><h2>Chapter</h2>
      <img src="https://example.com/photo.webp" onerror="alert(1)">
      <svg onload="alert(1)"><script>alert(1)</script></svg>
      <iframe srcdoc="<script>alert(1)</script>"></iframe>
      <object data="https://example.com"></object><style>body{display:none}</style>
      <details ontoggle="alert(1)"><summary>Question</summary>Answer</details>`;
    const panels = splitArticle(html);
    const result = panels.map((panel) => panel.html).join("");
    expect(result).not.toMatch(
      /<script|<svg|<iframe|<object|<style|onerror|onload|ontoggle|alert\(1\)/i,
    );
    expect(panels.map((panel) => panel.title)).toEqual([null, "Chapter"]);
    expect(result).toContain("Answer");
  });

  it("blocks encoded and whitespace-obfuscated executable URLs and embedded data", () => {
    const result = sanitizeArticleHtml(`<a href="jav&#x61;script:alert(1)">one</a>
      <a href="java&#10;script:alert(1)">two</a><a href="vbscript:bad">three</a>
      <img src="data:image/svg+xml,bad"><video src="javascript:bad" poster="javascript:bad">
      <source src="data:text/html,bad"></video>`);
    expect(result).not.toMatch(/href=|src=|poster=/);
  });

  it("retains editorial photos, film controls, captions, tables, questions and service links", () => {
    const result = sanitizeArticleHtml(`<figure class="pin-pair"><div>
      <img src="https://example.com/photo.webp" alt="Hair" width="640" height="800" loading="lazy" decoding="async">
      </div><figcaption>Inspiration</figcaption></figure>
      <aside class="short"><h2>Summary</h2></aside><aside class="ask">Ask us</aside>
      <ol class="timeline"><li>Step</li></ol><details open><summary>Question</summary><p>Answer</p></details>
      <figure class="film"><video controls playsinline preload="none" aria-label="Color technique"
        poster="https://example.com/poster.webp" width="480" height="848"
        style="display:block;width:100%;max-width:480px;aspect-ratio:480/848;margin:0 auto;background:#000;object-fit:contain">
        <source src="https://example.com/film.mp4" type="video/mp4"></video></figure>
      <table><tr><th scope="col">Name</th><td colspan="2">Value</td></tr></table>
      <a href="/balayage">Balayage</a><a href="tel:+19142850800">Call</a>`);
    for (const text of [
      'class="pin-pair"',
      'alt="Hair"',
      'loading="lazy"',
      "Inspiration",
      'class="short"',
      'class="ask"',
      'class="timeline"',
      "<summary>Question</summary>",
      "controls",
      "playsinline",
      'preload="none"',
      'aria-label="Color technique"',
      'poster="https://example.com/poster.webp"',
      'src="https://example.com/film.mp4"',
      "max-width:480px",
      'colspan="2"',
      'href="/balayage"',
      'href="tel:+19142850800"',
    ])
      expect(result).toContain(text);
  });

  it("removes arbitrary styles and classes and protects new-tab links", () => {
    const result = sanitizeArticleHtml(`<p class="site-header" style="position:fixed">Text</p>
      <video style="background:url(javascript:bad);position:fixed" onplay="bad()"></video>
      <a href="https://example.com" target="_blank" rel="opener">Read</a>`);
    expect(result).not.toMatch(/site-header|style=|onplay|javascript/);
    expect(result).toContain('rel="noopener noreferrer"');
  });
});
