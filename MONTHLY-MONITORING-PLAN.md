# Monthly SEO / GEO / AEO Monitoring Plan

The intended service-site host is `freelance.fateen.dev`. The six primary routes are live, but the current deployment still points canonical/OG URLs and the sitemap at `fateen.dev`. Deploy the source correction first, then capture a fresh baseline.

## One-time setup

- Verify the canonical production host and HTTPS redirect. Submit its sitemap to Google Search Console and Bing Webmaster Tools.
- Confirm ownership and access. Do not share credentials in reports or source code.
- Record the deployment date, page inventory, analytics consent setup and current contact conversion events.
- Save baseline screenshots and Lighthouse runs for `/`, `/projets`, `/agence`, `/conception-residentielle`, `/retail-food-concept` and `/contact`.
- Add a fixed answer-engine prompt set based on the questions in `AEO-AUDIT.md`; record date, platform, query, answer excerpt and citation URL. Treat this as manual observation, not a representative ranking metric.

## Cadence

| Cadence | Check | Evidence to retain | Action threshold |
|---|---|---|---|
| Weekly for first month after release; monthly thereafter | HTTP status for every canonical route, sitemap availability, robots availability, HTTPS and redirect behavior | Date-stamped status CSV or deployment monitor report | Investigate any unexpected 4xx/5xx, redirect loop, indexed 404 or sitemap URL that is not canonical. |
| Weekly for first month; monthly thereafter | Sample internal links and check Search Console indexing/crawl errors | Crawl export, Search Console page indexing report | Fix broken links and ensure intended indexable pages are discoverable. Do not force-index noindex archive pages. |
| Monthly | Search Console performance by page/query/device/country; Bing query and crawl reports if configured | Export query, impressions, clicks, CTR, average position and date range | Compare to the previous period and same period last year when enough data exists; annotate releases and seasonality. |
| Monthly | Conversion quality and contact-flow health | Form/CTA event counts and a manual, non-submitting UI test | Investigate a broken CTA or meaningful conversion drop; never submit a real enquiry during QA without authorization. |
| Monthly | Mobile and desktop Core Web Vitals field reports | CrUX/Search Console CWV p75 where available; PageSpeed lab report as a separate artifact | Review any field group outside LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at p75. Separate field evidence from lab scores. |
| Monthly | AI crawler access and answer/citation spot checks | Server logs if available; dated manual check sheet for a stable query set | Check that relevant crawlers are not blocked and that cited URLs are current. No citation presence is guaranteed. |
| Quarterly | Content accuracy, service claims, page overlap, orphan routes, canonical and structured-data review | Approved fact sheet, crawl graph and schema validation output | Remove outdated claims, fix duplicate intent, update only authorized case studies and offers. |
| On each release | Production build, route/status smoke test, JSON-LD parse, metadata/canonical check and visual regression | Build output, browser run, screenshots and diff summary | Block release on build errors, wrong canonical origin, missing critical content, route failures or invalid JSON. |

## Monthly checklist

1. Confirm the production domain and all six canonical page URLs return expected status codes.
2. Fetch `robots.txt` and `sitemap.xml`; verify the sitemap contains only canonical indexable URLs.
3. Inspect Search Console and Bing coverage, sitemap, manual-action/security and query reports.
4. Review branded and non-branded search terms by page and intent; annotate changes without presenting average position as a precise rank.
5. Review field CWV separately from Lighthouse lab runs, on mobile and desktop.
6. Test navigation, project links, contact details, keyboard focus and mobile layout. Do not send external messages or enquiries during a test.
7. Check whether current service copy, project permissions, availability and contact information remain accurate with Fateen.
8. Run the fixed AI answer/citation prompts and store exact dates and URLs. Do not infer platform-wide visibility from a few checks.
9. Log every change, source of evidence, owner and follow-up date.

## Current baseline gaps

- Search Console, Bing Webmaster Tools, web analytics and server logs were not connected for this audit.
- PageSpeed Insights API returned HTTP 429; Lighthouse results are local lab runs, not CrUX field CWV.
- The live service routes return 200 at `freelance.fateen.dev`, but current canonical and sitemap references still point to `fateen.dev`. Confirm the corrected deployment before treating any local result as production monitoring.
- No keyword volume/rank dataset or AI citation analytics were available. Future reports must label source, geography, device and date range for each such metric.
