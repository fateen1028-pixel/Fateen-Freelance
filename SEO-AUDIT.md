# Technical SEO Audit

**Audit date:** 10 December 2026  
**Scope:** React/Vite source in this workspace and the live site at `https://freelance.fateen.dev`.  
**Evidence labels:** **Verified** means measured or observed during this audit. **Recommendation** means a proposed next action. Findings describe the state at audit time and can change after deployment.

## Executive summary

The live freelance subdomain serves the expected service portfolio. Its six primary routes return HTTP 200 and redirect to trailing-slash URLs. The major production issue is that their canonical URLs, Open Graph URLs, robots sitemap directive and sitemap entries still point to `https://fateen.dev`. That origin serves different content. This cross-domain canonical/sitemap mismatch can lead search engines to attribute or consolidate the service pages under the wrong host.

I corrected the source default, static metadata, sitemap and robots file to use `https://freelance.fateen.dev`, and made non-root canonicals/sitemap URLs use trailing slashes to match production redirects. The live deployment still serves the old references; a new deployment is required for the correction to take effect.

The generated route HTML has metadata and JSON-LD but an empty React root; page body content is injected by JavaScript. The local preview also serves unknown paths with HTTP 200 and a “Page not found” view. These need rendering/host handling work beyond the origin correction.

## Findings

| Priority | Finding | Evidence and impact | State |
|---|---|---|---|
| **Critical** | Live canonical, Open Graph URL and sitemap point to the wrong domain. | **Verified:** all six pages at `freelance.fateen.dev` return 200, but their static canonical and `og:url` values point to `https://fateen.dev`. Live `robots.txt` points at `https://fateen.dev/sitemap.xml`; that sitemap lists the six URLs on the wrong host. `fateen.dev` serves a different student portfolio. | **Source fixed:** `scripts/prerender-seo.mjs`, `src/seo.ts`, `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `README.md` now use the freelance subdomain and trailing slash paths. **Not live yet:** deploy the updated build, then re-fetch all six canonicals and the sitemap. |
| **High** | Main content is client-rendered only in route HTML. | **Verified:** the live response contains route-specific title/metadata, but `#root` is empty and the body is added by JavaScript. Some crawlers/retrieval systems may not render JS. Google can render JavaScript but recommends server rendering or prerendering where practical ([JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)). | Improve with SSR or real static HTML prerendering that preserves current interactions. This is a rendering architecture change and is not included. |
| **High** | Unknown local paths can become soft 404s. | **Verified:** Vite preview serves `/not-a-route` with HTTP 200 and client-side “Page not found” content. It has not been confirmed how the production host responds to an unknown path. | Configure the host to return 404 for unknown URLs; preserve explicit aliases/redirects only. Host configuration was not changed. |
| **Medium** | Legacy/archive routes are orphaned from the home-page link graph. | **Verified:** browser link-graph scan covered 48 locally served paths; only 18 were reachable from `/`. Orphans include legacy project details, articles and old commerce/confirmation routes. Project/article archive routes are `noindex`, but remain directly accessible. | Decide whether to retain, link, redirect or remove old archive and commerce routes. Avoid exposing unrelated architecture copy in this digital-services portfolio. This content/routing decision is not included. |
| **Medium** | Accessibility contrast needs targeted review. | **Verified:** Lighthouse accessibility was 94–96/100 across the six local indexable templates and reported a `color-contrast` audit failure. | Check low-contrast labels and muted text against WCAG requirements while preserving the visual palette. |
| **Medium** | Initial JavaScript bundle is large and Vite warns about it. | **Verified:** production build emits an approximately 706 kB minified JS entry (about 200 kB gzip) and a chunk-size warning. This can cost more on constrained mobile networks and contribute to interaction delay. | Consider route-level lazy loading and motion-code splitting after profiling. |
| **Low** | One social preview image is shared across all six indexable routes. | **Verified:** all six entries in `seo-routes.json` use `/og-fateen.jpg`. | Create page-specific social images from approved brand imagery without inventing project claims. |
| **Low** | Legacy archive metadata uses generic descriptions. | **Verified:** `scripts/prerender-seo.mjs` assigns a generic archive description to old project and article routes; those routes are `noindex,follow`. | If an archive page is retained and later made indexable, write an accurate page-specific description first. |

## Verified crawl and metadata checks

- The live homepage, `/projets`, `/agence`, `/conception-residentielle`, `/retail-food-concept` and `/contact` all return HTTP 200. Non-root paths redirect to their trailing-slash versions.
- The live page titles and descriptions are route-specific. The current live canonicals and Open Graph URLs are wrong-origin; correction is in source but requires deployment.
- `seo-routes.json` contains six intended indexable routes and a legal route marked `noindex`. The generated sitemap excludes legal and legacy archive routes.
- Six local generated JSON-LD blocks parsed as valid JSON. This verifies syntax, not Google eligibility or factual truth beyond user-supplied business details.
- Live `robots.txt` contains `User-agent: *`, `Allow: /`, and the incorrect `fateen.dev` sitemap URL. The wildcard allows public access, including OAI-SearchBot, unless server-side controls interfere.
- Browser automation loaded all 48 known local paths with HTTP 200, found no JavaScript page errors or failed loaded images, and completed delayed navigation to `/projets`.
- A 390 × 844 viewport check found no horizontal overflow on the six main templates. This does not certify every device size or browser.
- Four supplied project destinations returned HTTP 200: Phoenix Prime, Hopscotch Steps, SHIC and the Wix-hosted shoes page. These checks do not validate their content or image-use rights.
- Vite production build completes. `git diff --check` found no whitespace errors; Git emitted line-ending normalization notices only.

## Lighthouse lab results

Lighthouse 12.8.2, Chromium desktop preset, local Vite preview (`127.0.0.1:4173`), after responsive-image optimization. These are lab runs, not field data.

| Route | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 100 | 94 | 100 | 100 | 0.4 s | 0.7 s | 53 ms | 0.000 | 456 KiB |
| `/projets` | 100 | 95 | 100 | 100 | 0.4 s | 0.5 s | 0 ms | 0.000 | 628 KiB |
| `/agence` | 99 | 94 | 100 | 100 | 0.5 s | 1.0 s | 12 ms | 0.000 | 795 KiB |
| `/conception-residentielle` | 97 | 96 | 100 | 100 | 0.5 s | 0.6 s | 135 ms | 0.000 | 276 KiB |
| `/retail-food-concept` | 100 | 94 | 100 | 100 | 0.5 s | 0.8 s | 0 ms | 0.000 | 478 KiB |
| `/contact` | 100 | 94 | 100 | 100 | 0.5 s | 0.5 s | 0 ms | 0.000 | 217 KiB |

Mobile lab comparisons on three image-heavy templates recorded performance changes of 60→94 on `/`, 75→91 on services, and 68→88 on process. Transfer changed 964→318 KiB, 476→276 KiB, and 1816→478 KiB respectively. After optimization, mobile lab LCP was 2.9 s on `/`, 2.3 s on services, and 3.5 s on process; home/process remain above the 2.5 s field target when assessed at the 75th percentile. Field thresholds are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 ([Core Web Vitals](https://web.dev/articles/vitals)).

**Field data not available:** PageSpeed Insights API returned HTTP 429; Search Console, Bing Webmaster Tools, CrUX field data and server logs were not connected. No rankings, impressions, keyword volumes, coverage status or field Core Web Vitals are asserted.

## Remaining owner decisions

1. Deploy the corrected canonical and sitemap origin to `freelance.fateen.dev`, then verify the public output.
2. Approve a rendering strategy for static page bodies and real 404 status handling.
3. Decide the fate of orphaned MERSI-era project/article, shop and checkout routes. Do not redirect unrelated routes to the home page by default.
4. Confirm service geography and support/pricing terms before adding local SEO claims or publishing answers about these policies.
