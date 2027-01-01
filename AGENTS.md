<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Keep former account URLs as redirect-only routes to the public homepage, so old account links remain usable without reintroducing member screens.
- Salon facts and editorial recognition live in `src/lib/salon.ts`; pages share them, keeping press features separate from awards for accurate attribution.
- Shared site chrome (header, footer, logo, reveal motion) lives in `src/components/site/`; all styling uses tokens/utilities in `src/styles.css`.
- Preload only the homepage opening photo; HeroFilm renders a static first frame without a timer or control, so removing slideshow controls never leaves unstoppable motion.

- Original media pointers and shared salon-work imagery are centralized in `src/lib/salon-media.ts`; shared film and collection presentation lives in `src/components/site/` to keep all pages consistent.
- Salon interior image URLs live in SALON_INTERIOR in salon-media; reuse them for opening preload, slideshow and all interior sections to keep AI-refined references consistent and distinct from documentary footage.
- Artist profiles use `artists_.$slug.tsx` as a separate detail route so they do not render inside the team index.
- Gift purchases and consultation submissions use the salon’s official external services; do not collect sensitive client data in a nonfunctional local form.
- Reuse VisitAndReviews on home and salon pages with review selections from salon.ts; preserve verbatim review text and the existing Google Maps embed so each page can curate reviews without duplicating presentation.
- Keep pointer-reactive photo motion in TouchPhoto and global CSS with reduced-motion support, so galleries and collections share the same interaction.
- FilmPlayer uses native uploaded footage and a pure-black stage without decorative artwork, to avoid external embeds and keep film presentation consistent.
- Keep decorative background artwork in ArtMotion and its animation in global CSS with reduced-motion support, so shared backgrounds stay consistent and separate from photography.
- Contact enquiries submit directly to the owner-selected FormSubmit AJAX relay with client schema validation; show acceptance only after a positive provider response and retain inputs on failure, so visitors can retry without losing their message. Do not add storage or managed email without a new request.
- Keep public/sitemap.xml synchronized with route-level staticData.sitemap decisions, shared public collections and published Journal articles; omit lastmod without authoritative page-specific content dates.
- The public site origin lives in `SITE_URL` in `src/lib/salon.ts` (sitemap and robots.txt must match it); addresses from the previous site stay as 301 redirect-only route files with `staticData.sitemap: false`, so old links and listings keep working.
- The Products page's numbered brand index and chapters live in `Collections.tsx` (non-compact mode) and derive the active brand from scroll position, not IntersectionObserver, because tall screens show two chapters at once.
- Product chapters share `.collection-editorial` motion with lettering from `data-brand`, scroll-derived `--chapter-shift`, and reduced-motion support; styled product images use real supplied packaging references so all brands have one consistent presentation.
- Scope Products typography and chapter spacing to collection classes; use shared lettering size, timing and stroke strength while preserving Oribe's right-origin motion, so brand treatments remain consistent without changing the homepage collection.
- Keep supplied editorial media separate from confirmed salon work in salon-media; place it only through MediaBackdrop behind existing sections, reusing MotionFilm for deferred, muted visibility-driven playback, pause and reduced motion so motion never competes with the opening image.
- Services uses faint films in all three reading chapters on blackened true-red backgrounds; scope film visibility to service chapters and preserve controls, leaving other pages without editorial hair backgrounds.

- Products keeps white fresh-surface chapters with white-background product photos and collection-editorial motion; no dark cinematic layout (rejected), hair films or light layers there.

- Apply the shared artist-portrait grading to team cards and staff profiles so portrait tones stay consistent without altering original source photographs.
- Keep social titles and descriptions on content routes, not the root layout, so shared links describe the specific page without inherited generic copy.
- Give each public content page one visible descriptive h1; keep decorative brand lettering separate so the page subject stays clear without losing editorial presentation.
- Generate homepage HairSalon JSON-LD in salon-seo from shared salon address, phone and hours; keep it on the homepage to avoid duplicating business entities across routes.
- Render social account lists through SocialLinks in the footer and Contact page, reading URLs from salon.ts so both presentations stay aligned.
- Use PageHero's neutral overlay option for the consultation portrait so shared red-tinted overlays do not recolor its charcoal hair and background.
- Journal articles are data: RankYak writes them to the `articles` table through the secret-checked server route `/api/public/rankyak-webhook` (logic in `rankyak.server.ts`, testable without a database); pages read published rows via `articles.functions.ts`, so content never lives in code files and drafts stay hidden.
- The article page template, not article HTML, carries both consultation links, so RankYak updates cannot remove them.
- The RankYak webhook emails the project owner (owner notification, text from `articleNotice`) after saving; an email failure never fails the delivery.
- Service search pages: `/highlights` plus `$service.tsx`, driven by `service-pages.ts` and `salon.ts`; ServiceTags links them, plus `SEARCH_TAGS`, which only point at the page for that kind of service.
- The article page cuts the stored HTML at top-level h2 headings (`article-sections.ts`) and `ArticleReader` shows each part as a panel with a scroll-derived chapter index, so RankYak articles get the same layout without special markup.
- Sanitize whole article HTML in `article-html.ts` before splitting panels; a shared allowlist protects old and new articles in server and client rendering.
- Section labels on main pages take the `tick-label` utility (corner tick shared with Journal panels) and BookButton is pill-shaped; add new section labels and buttons the same way so pages stay consistent.
- Homepage sections become rounded panels through the `.home-panels` wrapper in global CSS, with `PanelTicks` as the only added markup, so the look can change without touching section content.
- PageHero takes an optional `mobileImage` (tall crop served below 768px through `<picture>`), so opening photos keep their subject on phones without a second component.
- Photos ship as WebP no wider than 1440px; keep superseded asset pointers in place rather than deleting them, because the published site still requests the old URLs until the next publish.

- Scroll motion: Lenis (SmoothScroll) drives GSAP ScrollTrigger via `useScrollMotion` and `src/lib/motion.ts` queries; pinning is CSS sticky gated to wide screens without reduced motion, so phones never pin.
- AutoReveal animates un-wrapped content with the Web Animations API so nothing stays hidden or mismatches hydration; the homepage uses Reveal.
- The image curtain clips the child of a `data-reveal="image"` box, never the observed box itself, because a fully clipped box never intersects.
- Services `.service-card` items stack by sticky `--i` offsets; keep the Pause motion control (`services-still`; own sticky strip on phones) and no decorative initials (owner rejected them).
- AI features (`/api/service-helper`, `/api/journal-helper`, `/api/service-finder`) share the rules in `service-helper.ts`, know only `salonFacts()` plus the published article read on the server, store nothing and hand questions to `/contact?message=`; service names, prices and links in replies come from the menu, never the model.
- Every public page sets a self canonical via `pageUrl()`, so slash or old-site variants never become the main address.
- Old single-service URLs redirect via `oldServiceTarget()` to the matching service page, so old listings land on the relevant page.
