# Ahrefs no outgoing links: Phase 1 findings and linking plan

## Repository state

- Branch: `main`
- HEAD: `3e513980099b209abf68e981c4bdbcb76cd8735d`
- Working tree was clean at investigation start.
- Export: `resumebuilder_29-dec-2026_page-has-no-outgoin_2026-12-29_14-38-59.csv`
- The export contains 100 URLs. Each is HTTP 200, marked not rendered, and reports zero internal and external outlinks. All 100 URLs are present in `frontend/public/sitemap.xml`.

## Findings

- `frontend/src/main.jsx` mounts the React application under `BrowserRouter`; route definitions live in `frontend/src/App.jsx`.
- The shared `Navbar` is included on non-admin routes and uses React Router `<Link>` elements. Content category and article components also contain category navigation, breadcrumbs, related links, and calls to action.
- `frontend/index.html` contains an empty `#root` and loads the app through a JavaScript module. Its initial HTML has no page anchors.
- `frontend/scripts/prerender-seo.mjs` copies that Vite shell to every sitemap route and adds canonical tags (plus `/cv-maker` metadata). It does not render React.
- The combination of an empty initial root, shell-only route output, and Ahrefs marking pages as not rendered explains the uniform zero-outlink results and default page titles.

## Linking strategy

1. Render each existing route in a headless browser during the existing post-build prerender step and save the rendered document at that route. This exposes existing route-specific links and shared navigation in the initial HTML without changing routing or duplicating navigation.
2. Preserve contextual content links by family: resume guides to related guides, examples, and the Resume Builder; resume examples to career guides, templates, and the builder; CV Maker guides to CV Maker, Resume Builder, and AI Resume Builder where relevant; cover letter pages to related examples/guides and Cover Letter Builder; international/career advice pages to related guides and applicable tools.
3. For landing pages and tools, retain existing feature, template, pricing, and guidance links. For contact, policies, reviews, job flows, and template/application pages, use links appropriate to their purpose and avoid forced editorial links.
4. Verify generated HTML anchors and local destinations for all 100 URLs. Any route that still has no useful link after rendering will be reported for manual review. A later Ahrefs crawl is required to confirm the audit status.

## URL-by-URL plan coverage

The URL-level source inventory is the 100-row CSV above. Routes under each path family are served by these source components and receive the corresponding link treatment:

| URL family | Source | Planned outgoing links |
|---|---|---|
| `/content-categories/resume-guides/**` | `src/content-categories/resume-guides/` and article components routed from `src/App.jsx` | Related resume guides, appropriate resume examples, Resume Builder |
| `/content-categories/resume-examples/**` | `src/content-categories/resume-examples/` and article components routed from `src/App.jsx` | Relevant career guides/templates and Resume Builder |
| `/content-categories/cv-maker-guides/**` | `src/content-categories/cv-maker-guides/` | CV Maker, Resume Builder, AI Resume Builder, related guides where context fits |
| `/content-categories/cover-letter/**` | `src/content-categories/cover-letter/` | Related cover letter guidance/examples and Cover Letter Builder |
| `/content-categories/international-career/**` | `src/content-categories/international-career/` | Related country guidance and relevant CV/resume tools |
| `/content-categories/career-advice/**` | `src/content-categories/career-advice/` | Related career guidance and relevant CV/resume tools |
| `/content-categories` | `src/content-categories/ContentCategories.jsx` | Existing category cards and navigation |
| All other CSV routes | Route-specific components in `src/App.jsx`, plus shared `src/components/Navbar.jsx` | Existing route-appropriate navigation and page links; no forced editorial links |

## Implementation and verification

- Updated `frontend/scripts/prerender-seo.mjs` to start Vite preview after the production build, render each sitemap route with the already-installed Puppeteer package, and write the route-specific rendered HTML into `dist`. Existing canonical handling and the CV Maker metadata override are retained.
- The build generated rendered HTML for all 100 sitemap URLs. Inspection of those 100 output files found **4,343 internal anchors** and **427 external anchors** in total; every URL has at least 27 internal anchors and the expected canonical URL. These are the existing rendered links, not newly inserted links.
- `AHREFS_OUTGOING_LINKS_VERIFICATION.csv` lists every audited URL, its rendered internal/external anchor counts, the internal destinations and external domains found, and the canonical URL. This is the URL-by-URL record of the rendered link plan/outcome.
- Every CSV URL now has a generated route file. No anchor destinations were added or changed by this implementation. Some existing anchors point to app routes intentionally excluded from the sitemap (for example template previews); these are still declared in `src/App.jsx`.
- Production build completed. Vite emitted pre-existing duplicate-key and CSS warnings plus the large-chunk warning.
- `node --test`: 17 passed, 1 failed. The failure is `scripts/web2-photo.test.mjs` (“photo copy preserves all existing content and paginates without overflow”), whose expected fixture differs from the current content by the `hiddenSections` values. This failure is unrelated to the prerender change.
- A subsequent Ahrefs crawl is still required; the repository build cannot confirm Ahrefs’ report status.
