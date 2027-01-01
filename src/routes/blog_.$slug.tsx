import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { ArticleHelper } from "@/components/site/ArticleHelper";
import { ArticleReader } from "@/components/site/ArticleReader";
import { readingMinutes } from "@/lib/article-sections";
import { articleDate, articleQuery } from "@/lib/articles";
import { NOT_FOUND_META, pageUrl, articleStructuredData } from "@/lib/salon-seo";

export const Route = createFileRoute("/blog_/$slug")({
  staticData: { sitemap: true },
  loader: async ({ context, params }) => {
    const article = await context.queryClient.ensureQueryData(articleQuery(params.slug));
    // Drafts are never returned to visitors, so they are missing here too.
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    if (!a) return { meta: NOT_FOUND_META };
    const title = a.meta_title || `${a.title} | Vasken Salon`;
    const description =
      a.meta_description || a.excerpt || `${a.title} — from the Vasken Salon Journal.`;
    const url = pageUrl(`/blog/${encodeURIComponent(a.slug)}`);
    const image = a.header_image_url?.startsWith("https://") ? a.header_image_url : null;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
        ...(a.published_at
          ? [{ property: "article:published_time", content: a.published_at }]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            articleStructuredData({ title: a.title, slug: a.slug, description, image, publishedAt: a.published_at }),
          ),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: () => (
    <ArticleMessage
      title="Article not found"
      text="This article does not exist or is no longer published."
    />
  ),
  errorComponent: ArticleError,
});

function ArticleMessage({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[900px] px-6 pb-28 pt-44 text-center md:px-10">
        <h1 className="display-md">{title}</h1>
        <p className="mt-6 font-serif text-2xl">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-8">
          {children}
          <Link to="/blog" className="link-luxe">
            All articles
          </Link>
        </div>
      </div>
    </section>
  );
}

function ArticleError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <ArticleMessage title="This article didn't load" text="Something went wrong on our end.">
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
    </ArticleMessage>
  );
}

function ArticlePage() {
  const { slug } = Route.useParams();
  const { data: a } = useSuspenseQuery(articleQuery(slug));
  if (!a) return null;
  const date = articleDate(a.published_at);
  const html = a.html ?? "";
  return (
    <article className="article-page bg-paper text-ink">
      <header className="article-hero">
        {a.header_image_url && (
          <img
            src={a.header_image_url}
            alt=""
            width={1200}
            height={800}
            fetchPriority="high"
            decoding="async"
            className="article-hero-photo"
          />
        )}
        <div className="article-hero-inner">
          <div className="article-panel-labels">
            <Link to="/blog">← Journal</Link>
            {date && <time dateTime={a.published_at ?? undefined}>{date}</time>}
            <span>{readingMinutes(html)} min read</span>
          </div>
          <div>
            <h1 className="article-title">{a.title}</h1>
            <Link
              to="/consultation"
              className="group eyebrow mt-9 inline-flex items-center gap-4 rounded-full border border-primary px-6 py-3.5 text-cream transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"
            >
              Book a complimentary consultation
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </header>
      <ArticleReader html={html}>
        <ArticleHelper key={a.slug} slug={a.slug} title={a.title} />
        <section aria-labelledby="article-consultation" className="article-panel article-close">
          <div className="article-panel-labels" aria-hidden="true">
            <span>Complimentary</span>
            <span>White Plains</span>
          </div>
          <h2 id="article-consultation" className="font-serif text-3xl leading-tight md:text-5xl">
            Book your consultation
          </h2>
          <p className="mt-5 max-w-[46ch] font-serif text-xl text-cream-dim">
            Every color service at Vasken Salon starts with a one-on-one conversation about your
            hair, its history and the look you want.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
            <Link
              to="/consultation"
              className="group eyebrow inline-flex items-center gap-4 rounded-full bg-primary px-7 py-4 text-primary-foreground transition-colors duration-500 hover:bg-cream hover:text-ink"
            >
              Book your consultation
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/blog" className="link-luxe text-cream-dim">
              More from the journal
            </Link>
          </div>
        </section>
      </ArticleReader>
    </article>
  );
}
