# SEO expansion plan

Living document. It records the strategy, what is already built, what is pending and how to resume the work in a new session. Update the **Status** section whenever a phase moves.

_Last updated: 2026-10-26._

## 1. Goal and strategy

Grow organic visibility on Google and other search engines (and AI search) beyond the original three URLs, with content that converts into diagnostic requests.

Three layers that feed each other:

| Layer | Search intent | Pages | Job |
| --- | --- | --- | --- |
| Commercial | "contratar auditoría / contador externo / regularización" | One page per service | Convert |
| Informational | "cómo se hace X / qué pasa si Y" | Blog articles | Attract and educate, then lead to the commercial page |
| Trust | "¿puedo fiarme de esta firma?" | Nosotros, author/reviewer, sectors, cases | Back up the other two |

A blog without service pages brings visits that do not convert, which is why service pages came first in the build order.

Realistic expectation: a young domain competing against established Peruvian accounting publishers needs roughly 3-6 months of consistent publishing before meaningful traction (experience-based estimate, not a guarantee). Long-tail, specific and locally relevant topics beat generic ones.

## 2. Constraints that shape every decision

- **Positioning is "empresas".** Copy and metadata target companies without repeating size qualifiers. Tests reject `mypes`, `pymes`, `microempresas` and limit "empresas medianas y grandes" to one home FAQ answer. Applies to articles and service pages.
- **No invented claims.** Service copy only restates what the firm already publishes. The free diagnostic is an initial assessment of selected information: never an audit, exhaustive review or opinion.
- **Tax/labor content is sensitive (YMYL).** Cite official sources, show the review date, never publish a rule nobody on the team verified.
- **Launch gate.** Indexing, canonical, sitemap, RSS and structured data only exist when `PUBLIC_LAUNCH_READY=true` and a valid `SITE_URL` are set. Previews stay `noindex`.
- **Authorship is not invented.** Posts are signed "Equipo J&J". A named person (for example Jorge Zavala) must approve it first; prefer `reviewedBy` after a real review.

## 3. URL map

| URL | Status |
| --- | --- |
| `/`, `/nosotros/`, `/servicios/` | Live (original) |
| `/servicios/<slug>/` (7 pages) | Built in phase 2 |
| `/blog/`, `/blog/<slug>/` | Built in phase 1 (1 sample article) |
| `/404.html` | Built in phase 1 (needs Cloudflare setting, see section 7) |
| `/rss.xml`, `/llms.txt`, `/sitemap-index.xml` | Generated (RSS and sitemap only in launch builds) |
| `/blog/categoria/<pillar>/` | Planned, only when a pillar has 3+ articles |
| `/sectores/<sector>/` | Planned (commercial, industrial, construction, based on real experience declared in `aboutCompany.ts`) |
| `/recursos/` | Planned (downloadable checklists as lead magnets) |

Service slugs (stable, never rename once published): `auditoria-financiera-y-tributaria`, `outsourcing-contable-y-financiero`, `gestion-laboral-y-planillas`, `procesos-contables-y-control-interno`, `regularizacion-contable-y-tributaria`, `consultoria-sistemas-erp`, `diagnostico-contable-y-tributario`.

Avoid doorway pages (the same page repeated per city or district). Regional pages only make sense with a real local presence.

## 4. Status

| Phase | Scope | Status | Branch / commits |
| --- | --- | --- | --- |
| 1 | Content collection, blog pages, article layout and structured data, sitemap exclusion list with truthful `lastmod`, RSS, generated `llms.txt`, 404, source-page attribution in the contact form, contract tests, preview packager support, docs | **Done** | `feat/blog-seo-foundation` (7 commits from `92b0433`) |
| 2 | One page per service, internal linking (catalog, home, articles, service to articles, `llms.txt`), tests that discover pages from the catalog, this plan | **Done** | `feat/service-pages` (stacked on phase 1) |
| 3 | Editorial program: real articles, calendar, review workflow, categories, sector pages, resources | **Pending** | - |
| 4 | Authority and measurement: Search Console / Bing, Business Profile, mentions, KPI review loop | **Pending** | - |

Merge order: `feat/blog-seo-foundation` into `feat/audit-landing`, then `feat/service-pages`. Nothing has been pushed, merged or deployed. `.gitignore` changes and `Colaboradores/` in the working tree are the owner's, not part of this work.

Verification at the end of phase 2: `npm test` 62/62, `astro check` 0 errors, launch-ready build inspected (sitemap, RSS, robots, 404 `noindex`).

## 5. Editorial backlog (phase 3)

Titles are hypotheses: validate each against Search Console queries and keyword research before writing. One search intent per article; every article links to its service page and 1-2 siblings.

| Pillar (`pillar:`) | Working title | Intent |
| --- | --- | --- |
| `diagnostico` | Qué esperar de un diagnóstico contable y tributario | Done (sample, needs owner review) |
| `auditoria` | Auditoría tributaria ante SUNAT: qué esperar | Informational |
| `auditoria` | Auditoría financiera para empresas: cuándo conviene | Informational / commercial |
| `auditoria` | Auditoría interna vs externa | Comparison |
| `outsourcing` | Qué incluye el outsourcing contable | Informational / commercial |
| `outsourcing` | Contador interno vs outsourcing contable: costo real | Comparison |
| `planillas` | PLAME y T-Registro: errores frecuentes | Informational (verify rules) |
| `planillas` | Beneficios sociales: qué revisar en tu empresa | Informational (verify rules) |
| `regularizacion` | Declaraciones pendientes: por dónde empezar | Informational / commercial |
| `regularizacion` | Libros contables atrasados: ruta de regularización | Informational |
| `procesos` | Controles internos mínimos en el área contable | Informational |
| `erp` | Cómo elegir un sistema contable para tu empresa | Commercial investigation |

Cadence: 2-4 reviewed articles per month beats many unreviewed ones. Revisit each article every 6-12 months and set `updatedDate`.

Other phase 3 work:

- Categories pages once a pillar reaches 3 articles.
- Sector pages from the experience the firm already declares.
- Lead magnets (checklists) under `/recursos/` if the owner approves them.
- Case studies or testimonials only with written authorization.
- Consider shortening the brand suffix in titles (see section 8).

## 6. Technical reference

- **Articles:** `src/content/blog/*.md`. Schema in `src/content.config.ts`; the authoring rules are in [`blog-authoring.md`](blog-authoring.md). Drafts show only in `npm run dev`.
- **Service pages:** `slug` per service in `src/data/serviceCatalog.ts`; page copy (situations, answers, search metadata) in `src/data/serviceDetails.mjs`; template `src/components/ServiceDetailPage.astro` via `src/pages/servicios/[slug].astro`. Adding a service needs an entry in both files.
- **Shared layout:** `BaseLayout.astro` takes `ogType`, `article`, `structuredData` (a function that receives the canonical URL and business `@id`) and `noindex`.
- **Generated assets:** `astro.config.mjs` (sitemap filter and `lastmod`, reads front matter through `config/blog-content.mjs`), `src/pages/[feed].xml.ts` (a dynamic route so no file exists outside launch builds), `src/pages/llms.txt.ts` + `src/data/llms.mjs`.
- **Tests:** contract tests in `tests/site.test.mjs` discover articles and services from disk, so new content needs no test edits. All build-based tests must stay in that one file: parallel Astro builds share the `.astro` data store and race.
- **Preview package:** `scripts/package-pages-preview.mjs` keeps a closed allowlist; it accepts `blog/<slug>/`, `servicios/<slug>/` and `404.html` and removes `rss.xml` and `llms.txt`.
- **Contact attribution:** the form sends the same-origin referrer path as optional `source`; the Worker keeps only plain lowercase site paths and adds a `Página de origen` line to the email.
- **Home page markup:** do not add a scoped `<style>` to `HomePage.astro` (it stamps `data-astro-cid` on every element and breaks markup-based tests); use `is:global` as done for `.supporting-link`.

## 7. Decisions and actions that need the owner

1. Review the sample article and the page copy (situations and answers) for all seven services before launch; they were written only from existing site statements.
2. Who signs and who technically reviews articles (named author approval, `reviewedBy`).
3. Deploy: the Workers setting `assets.not_found_handling: "404-page"` is in `wrangler.jsonc` (commit `1ee72f4` in phase 1); it only takes effect after deploying, and can be dropped by reverting that commit.
4. Search Console and Bing Webmaster Tools: add the property, submit `sitemap-index.xml`, request indexing of new URLs (needs account access).
5. Is there a physical office and address? It decides whether local SEO and a Google Business Profile make sense.
6. Are there client cases or testimonials with written authorization?
7. Confirm the production site is launched (`PUBLIC_LAUNCH_READY=true`, real `SITE_URL`); until then nothing here is indexable.

## 8. Known findings and debt

- `/servicios/` title is 82 characters because of the long brand suffix; search engines will cut it. Copy was left as approved. The contract test only requires the part before `|` to fit in 60 characters.
- The "Cómo trabajamos" block on service pages reuses the global four-step process (which mentions an "evaluación inicial"); consider service-specific wording.
- Heading anchors in articles keep accents (`#qué-es-...`). They work, but avoid linking to them from outside.
- `/odd/` is gitignored; the task logbooks (`odd/tasks/blog-seo-foundation.md`, `odd/tasks/service-pages.md`) are local only, mirrored in Engram under `odd/<feature>/tasks`.

## 9. Measurement

- Tools: Search Console (queries, impressions, CTR, indexing), Bing Webmaster Tools, and the `Página de origen` line in contact emails to attribute leads to pages.
- Review monthly: queries at positions 8-20 (best candidates to improve), pages with impressions but low CTR (title/description), articles older than 6-12 months (refresh).
- Do not expect FAQ rich results: Google restricts them mostly to government and health sites, so `FAQPage` markup is intentionally not used.

## 10. How to resume in a new session

1. `git switch feat/service-pages` (or the merged branch) and `git log --oneline -15` to see what is done.
2. Read this file, [`blog-authoring.md`](blog-authoring.md) and the README section "SEO and launch safeguards".
3. Search Engram project `auditores` for topic keys `architecture/seo-content`, `odd/blog-seo-foundation/tasks` and `odd/service-pages/tasks` (`mem_search`, then `mem_get_observation`).
4. Run the checks before changing anything:
   - `npm test` (about 30 s, builds several fixtures)
   - `CI=1 node node_modules/astro/bin/astro.mjs check` (avoid `npx astro check`, it can hang waiting for input)
5. Shell notes (Windows): PowerShell does not accept `&&`; the Astro preview may already be running on port 4327 (browsers cache static CSS, add `?v=2` when re-checking a rebuilt `dist`).
6. Pick the next item from section 5 or section 7, create a branch, write the article, run the checks and commit with a conventional message.
