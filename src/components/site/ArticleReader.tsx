import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { splitArticle } from "@/lib/article-sections";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";

const two = (n: number) => String(n).padStart(2, "0");

/** An article body shown as numbered panels, with a chapter index that follows the reader. */
export function ArticleReader({ html, children }: { html: string; children?: React.ReactNode }) {
  const sections = useMemo(() => splitArticle(html), [html]);
  const chapters = useMemo(() => sections.filter((s) => s.title), [sections]);
  const [activeId, setActiveId] = useState<string | null>(null);

  // The chapter being read is derived from scroll position: tall screens show two at once.
  useEffect(() => {
    if (chapters.length === 0) return;
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= line) current = chapter.id;
      }
      setActiveId(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapters]);

  const activeNumber = chapters.findIndex((c) => c.id === activeId) + 1;

  return (
    <div className="article-layout">
      <aside className="article-index-wrap">
        <div className="article-panel article-index">
          <div className="article-panel-labels">
            <span>In this article</span>
            {chapters.length > 0 && (
              <span className="article-counter" aria-hidden="true">
                {two(activeNumber)}/{two(chapters.length)}
              </span>
            )}
          </div>
          {chapters.length > 0 && (
            <nav aria-label="Chapters in this article">
              <ol className="article-index-list">
                {chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      aria-current={chapter.id === activeId ? "true" : undefined}
                    >
                      {chapter.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="article-index-foot">
            <p>
              <span>Complimentary consultation</span>
              <Link to="/consultation">Book yours</Link>
            </p>
            <p>
              <span>Call the salon</span>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </p>
          </div>
        </div>
      </aside>
      <div className="article-panels">
        {sections.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            className="article-panel"
            aria-label={section.title ?? "Introduction"}
          >
            <div className="article-panel-labels" aria-hidden="true">
              <span>{two(i + 1)}</span>
              <span>{section.title ? "Chapter" : "Opening"}</span>
            </div>
            <div className="article-body" dangerouslySetInnerHTML={{ __html: section.html }} />
          </section>
        ))}
        {children}
      </div>
    </div>
  );
}
