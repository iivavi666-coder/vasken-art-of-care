import { createFileRoute, Link, type ErrorComponentProps, useRouter } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero } from "@/components/site/PageHero";
import { articleDate, articleListQuery } from "@/lib/articles";
import journalOpeningTall from "@/assets/journal-newspaper-opening-tall.webp.asset.json";
import journalOpening from "@/assets/journal-newspaper-opening.webp.asset.json";
import { pageUrl } from "@/lib/salon-seo";

const TITLE = "Hair Care Journal | Vasken Salon, White Plains";
const DESCRIPTION =
  "Hair color, cut and care advice from Vasken Salon in White Plains, New York: articles on balayage, healthy hair, treatments and salon visits.";

export const Route = createFileRoute("/blog")({
  staticData: { sitemap: true },
  validateSearch: (search): { page?: number } => {
    const page = Number(search["page"]);
    return Number.isInteger(page) && page > 1 ? { page } : {};
  },
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(articleListQuery(deps.page)),
  head: ({ loaderData }) => {
    const page = loaderData?.page ?? 1;
    const url = pageUrl(page > 1 ? `/blog?page=${page}` : "/blog");
    const title = page > 1 ? `Hair Care Journal — Page ${page} | Vasken Salon` : TITLE;
    const description = page > 1
      ? `Page ${page} of the Vasken Salon Journal: explore more hair color, cut and care advice from our White Plains, New York salon.`
      : DESCRIPTION;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: BlogPage,
  errorComponent: BlogError,
  notFoundComponent: () => <BlogMessage text="This page of the journal could not be found." />,
});

function BlogMessage({ text, children }: { text: string; children?: React.ReactNode }) {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[900px] px-6 pb-28 pt-44 text-center md:px-10">
        <p className="font-serif text-2xl">{text}</p>
        <div className="mt-10 flex justify-center gap-8">{children}</div>
      </div>
    </section>
  );
}

function BlogError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <BlogMessage text="The journal could not be loaded right now.">
      <button
        type="button"
        className="link-luxe"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </button>
    </BlogMessage>
  );
}

function BlogPage() {
  const { page: requested } = Route.useLoaderDeps();
  const { data } = useSuspenseQuery(articleListQuery(requested));
  const { articles, page, pageCount } = data;
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="The Vasken Salon Journal."
        image={journalOpening.url}
        alt="A folded newspaper titled The Vasken Journal tucked into a black leather bag"
        mobileImage={journalOpeningTall.url}
        imageClassName="object-[50%_30%] md:object-[72%_center]"
        neutral
      >
        <p className="font-serif text-xl text-cream">
          Notes on color, cut and care from our White Plains salon.
        </p>
      </PageHero>
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10">
          {articles.length === 0 ? (
            <p className="py-16 text-center font-serif text-2xl">
              {page > 1 ? "There are no more articles." : "The first article is on its way."}
            </p>
          ) : (
            <ul className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <li key={article.id}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: article.slug }}
                    className="article-card group block"
                  >
                    {article.header_image_url ? (
                      <div className="aspect-[3/2] overflow-hidden bg-ink/5">
                        <img
                          src={article.header_image_url}
                          alt=""
                          width={1200}
                          height={800}
                          loading={index < 3 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex aspect-[3/2] items-center justify-center bg-ink px-8 text-center"
                        aria-hidden="true"
                      >
                        <span className="font-serif text-3xl italic leading-tight text-cream md:text-4xl">
                          {article.title.split(":")[0]}
                        </span>
                      </div>
                    )}
                    {articleDate(article.published_at) && (
                      <p className="eyebrow mt-6 text-primary">
                        <time dateTime={article.published_at ?? undefined}>
                          {articleDate(article.published_at)}
                        </time>
                      </p>
                    )}
                    <h2 className="mt-3 font-serif text-3xl leading-tight group-hover:text-primary">
                      {article.title}
                    </h2>
                    {article.excerpt && (
                      <p className="mt-4 line-clamp-4 text-base leading-relaxed text-ink/75">
                        {article.excerpt}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {pageCount > 1 && (
            <nav aria-label="Journal pages" className="mt-20 flex items-center justify-between">
              {page > 1 ? (
                <Link
                  to="/blog"
                  search={page - 1 > 1 ? { page: page - 1 } : {}}
                  className="link-luxe"
                >
                  ← Newer
                </Link>
              ) : (
                <span />
              )}
              <p className="eyebrow">
                Page {page} of {pageCount}
              </p>
              {page < pageCount ? (
                <Link to="/blog" search={{ page: page + 1 }} className="link-luxe">
                  Older →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
