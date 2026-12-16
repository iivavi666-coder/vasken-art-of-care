import { Link } from "@tanstack/react-router";
import { SEARCH_TAGS, SERVICE_PAGES } from "@/lib/service-pages";

const tagClass =
  "eyebrow inline-block border border-primary/30 px-4 py-3 text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground";

/** Hashtag-style links to every service page; `current` marks the page being read. */
export function ServiceTags({ current }: { current?: string }) {
  return (
    <section aria-labelledby="service-tags" className="fresh-surface">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-10">
        <p className="eyebrow tick-label text-primary">White Plains, New York</p>
        <h2 id="service-tags" className="display-md mt-5">
          Find your service.
        </h2>
        <ul className="mt-10 flex flex-wrap gap-3">
          <li>
            <Link
              to="/highlights"
              aria-current={current === "highlights" ? "page" : undefined}
              className={tagClass}
            >
              #Highlights
            </Link>
          </li>
          {SERVICE_PAGES.map((page) => (
            <li key={page.slug}>
              <Link
                to="/$service"
                params={{ service: page.slug }}
                aria-current={current === page.slug ? "page" : undefined}
                className={tagClass}
              >
                #{page.tag}
              </Link>
            </li>
          ))}
          {SEARCH_TAGS.map((item) => (
            <li key={item.tag}>
              {"service" in item ? (
                <Link to="/$service" params={{ service: item.service }} className={tagClass}>
                  #{item.tag}
                </Link>
              ) : "article" in item ? (
                <Link to="/blog/$slug" params={{ slug: item.article }} className={tagClass}>
                  #{item.tag}
                </Link>
              ) : (
                <Link to={item.to} className={tagClass}>
                  #{item.tag}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
