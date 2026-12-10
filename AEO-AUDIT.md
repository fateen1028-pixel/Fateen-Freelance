# Answer Engine Optimization Audit

**Audit date:** 10 December 2026  
**Goal:** Make accurate service information easy to extract and quote without changing the established visual identity or inventing business facts.

## Findings

| Priority | Finding | Evidence | State |
|---|---|---|---|
| **Critical** | The live service pages declare another domain as canonical. | **Verified:** the intended service site at `freelance.fateen.dev` returns 200 on all six main routes, but its canonical/`og:url` metadata and sitemap point at `fateen.dev`, which serves a separate student portfolio. | The local source is corrected. Deploy it, then verify all live canonical and sitemap URLs resolve to `freelance.fateen.dev`. |
| **High** | Initial server HTML has no readable page body. | **Verified:** generated route HTML leaves `#root` empty. React fills the headings and text at runtime. A crawler that does not execute the app receives metadata/schema without the main answer text. | Render core headings, answer paragraph and key links in HTML before hydration. |
| **Medium** | Common buyer questions have no verified public answers. | **Verified:** service themes exist, but there are no confirmed price ranges, project timelines, revision policy, client input requirements, ownership terms, hosting/support policy or integration limits in the audited material. | Publish concise answers after Fateen confirms each policy. Do not fabricate estimates or guarantees. |
| **Medium** | Heading/content hierarchy is not fully answer-oriented. | **Verified:** the live public page had a blank h2 text sample during client-side animation, and the live Lighthouse run flagged heading-order semantics. The Studio hero in source animates its title client-side. | Preserve the animation while providing a complete accessible text equivalent from the first render; use one descriptive H1 and ordered section headings. |
| **Low** | FAQ structured data is not a substitute for useful answers. | **Verified:** no FAQPage strategy was added. Google limits FAQ rich results primarily to well-known government and health sites ([FAQ changes](https://developers.google.com/search/blog/2023/08/howto-faq-changes?hl=en)). | Add visible FAQs only when they help customers. Do not expect FAQ rich results. |

## Recommended answer blocks

These are prompts for approved content, not claims to publish without confirmation:

- **What does Fateen offer?** Summarize website design/development, Instagram poster/ad creative, CRM, CMS, ERP and business automation in one plain-language paragraph.
- **Who is the service for?** Confirm the business types, team sizes and geographic area before answering.
- **What happens after an enquiry?** Confirm the first meeting, discovery, proposal and approval sequence.
- **What information is needed to start?** Confirm whether the client should provide goals, branding, copy, photography, account access or existing system details.
- **How much does a project cost and how long does it take?** Publish only verified packages or explain that scope is estimated after discovery; do not invent price/time ranges.
- **Who owns the website, creative and accounts after launch?** Confirm deliverable, source-file, hosting and license terms.
- **Is ongoing support available?** Confirm the support period, maintenance options and response expectations.
- **Can CRM/ERP/CMS systems connect to existing tools?** List only integrations that are actually supported.

## Technical and semantic recommendations

1. Ensure each important URL serves its page’s factual answer text in the initial HTML. Avoid text that only exists after a delayed typing animation.
2. Use a single descriptive H1, followed by concise H2 questions or service sections. Keep visible text, accessible names and schema aligned.
3. Put an unambiguous answer near the top of the relevant page, then add detail and a next step. Avoid keyword-stuffed Q&A blocks.
4. Use the current `Person`, `WebSite`, `WebPage`/`AboutPage`/`CollectionPage`/`ContactPage`, and `Service` types only where facts support them. Structured data must reflect visible page content and meet Google policies ([structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)).
5. Provide descriptive link text such as “View selected website projects”, and ensure each case-study link has an accessible name. A handful of links may use arrow decoration; the arrow alone is not the name.
6. Check keyboard navigation and contrast as part of content QA. Lab accessibility scores were 94–96 and all six local templates had a contrast audit failure.

## Verified checks and limits

- All six generated JSON-LD blocks parsed successfully. Syntax validation does not establish that claims are accurate, that a rich result will show, or that an answer engine will cite the site.
- Local Lighthouse SEO score was 100/100 on all six indexable templates. This is a lab audit score, not evidence of rankings, answer inclusion or citations.
- Google’s FAQ rich result changes mean that FAQ schema should not be sold as a general rich-result tactic. Visible FAQs remain useful when they genuinely answer buyer questions.
- No Search Console query exports, customer interviews, support transcripts or keyword-volume datasets were available. The question list above is a validation backlog, not measured query demand.
