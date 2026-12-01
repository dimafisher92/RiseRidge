# RiseRidge SEO strategy: clicks and leads (from December 2026)

This file is the single source of truth for what the autopilot works on.
`weekly.md`, `daily.md`, `article.md` and `monthly.md` follow it. A human changes
it; the Monthly Strategy run may propose edits in Notion but does not rewrite it.

## Where we are (GSC 28 days to 2026-11-28, Clarity, SearchAtlas)

- **Clicks come from the brand, not from content.** 29 clicks in 28 days: 25 land
  on the homepage (brand searches such as "riseridge" and "rise ridge"), 2 on
  /about/, and the whole blog got 2.
- **Impressions grew 8x (630 → 5,196), but they are deep impressions.** Most come
  from two posts ranking 30–90 for hard head terms: "how much does seo cost"
  (508/mo, difficulty 67, we are ~83) and "how to choose an seo agency" (85/mo,
  difficulty 70, we are ~54). They will not produce clicks with our authority.
- **Some impressions are the wrong audience.** "seo for agencies", "start an seo
  agency", "seo client management", "seo software / monitor pricing" are agency
  owners and tool shoppers, not buyers.
- **What does rank:** long-tail and niche queries. "choosing an seo agency" #10,
  "how to choose seo company" #7, "seo for auto repair shops" #32 (276/mo,
  CPC $41), law-firm and agency-vs-in-house posts in the top 5 for small queries.
- **Service pages rank for the brand only.** /shopify-seo/, /ai-seo-agency/,
  /local-seo/ get no non-brand impressions in the top 30.
- **Authority is the bottleneck.** Almost no quality backlinks; most directory
  profiles are still not claimed. AI mention rate 9.7%, brand prompts only.
- **No lead measurement existed.** Organic sessions are 1–2 a day; the SEO
  checker gets a handful of visits; blog posts had a CTA only at the very end.

Conclusion: publishing 3 informational posts a week buys impressions, not
clicks or leads. Effort moves to winnable buyer-intent pages, pushing pages that
already rank 4–30, conversion, and authority.

## Goals (review on the 1st of each month)

1. **Non-brand clicks** (GSC clicks on queries that do not contain "riseridge" /
   "rise ridge"): from ~3 to 50 per 28 days by 2027-02-28.
2. **Leads from organic and AI search:** SEO checker submissions plus audit-call
   requests, attributed by landing page (Clarity events below). Target: 4+ a
   month by 2027-02-28.
3. **Non-brand queries in the top 10 with clicks:** 5 by 2027-02-28.
4. **AI mention rate on non-brand prompts:** above 0.

## Keyword gate (every new page or post must pass)

1. **Lead intent**
   - High: someone hiring or pricing help: "agency", "services", "company",
     "cost", "pricing", "for [industry]", "vs", "best X for Y".
   - Medium: a business owner's problem we solve, e.g. "Shopify store not
     recommended by ChatGPT", "Google Business Profile not showing".
   - Low: SEO practitioners, agency owners, tool or software shoppers, generic
     definitions. **Low is never targeted.**
2. **Winnability.** Look the keyword up with `se_lookup_keyword` (SearchAtlas):
   - difficulty ≤ 30: go;
   - 31–45: only if we already rank top 30 for the topic, or `facts.md` has a
     matching case study;
   - above 45: never a new page. Cover it as a section of an existing page.
3. **Proof.** Prefer topics where `content/facts.md` has a matching case study:
   - local service / auto glass (Charlotte);
   - catering;
   - beachfront resort / hospitality;
   - DTC Shopify (travel bags, accessories with the ChatGPT result);
   - SaaS;
   - multi-location retail;
   - our law-firm ChatGPT experiment.

Reference lookups (US, 2026-12-01):

| Keyword | Volume | CPC | Difficulty | Intent |
|---|---|---|---|---|
| shopify seo services | 1,052 | $18 | 45 | commercial |
| shopify seo agency | 1,004 | $21 | 45 | commercial |
| seo agency miami | 774 | $15 | 40 | commercial |
| generative engine optimization agency | 435 | $26 | 43 | commercial |
| seo for auto repair shops | 276 | $41 | 45 | informational |
| how to rank in chatgpt | 160 | $18 | 49 | informational |
| hotel seo agency | 113 | $38 | 24 | commercial |
| catering seo | 52 | $31 | 20 | informational |
| seo agency fort lauderdale | 41 | – | 41 | commercial |
| choosing an seo agency | 28 | – | 44 | informational |
| month to month seo | – | – | 26 | informational |
| seo company hollywood fl | – | – | 19 | commercial |
| how much does seo cost | 508 | $9 | 67 | informational (do not chase) |
| how to choose an seo agency | 85 | – | 70 | informational (do not chase) |
| llm seo | 646 | $15 | 70 | informational (do not chase) |
| law firm seo | 3,216 | $57 | 53 | informational (do not chase) |

## Weekly mix

| Day | Work |
|---|---|
| Mon | **New**: one page or post that passes the keyword gate (High intent first). |
| Tue | **Conversion / technical** Backlog task (CTAs, lead tracking, schema, speed). |
| Wed | **Push**: one page ranking 4–30 for a High/Medium-intent query (see below). |
| Thu | **Push or refresh** Backlog task. |
| Fri | **New** (gate) or a second **push** if no topic passes the gate. |

A push on a page:
- rewrite the title, H1 and first paragraph around the exact query;
- add the section or FAQ the ranking query is missing;
- add proof from `facts.md`;
- add 3+ internal links to the page from related posts, plus one from the
  matching service page.

## Priority queue (December 2026 – January 2027)

**Pushes (pages that already rank):**
1. `/blog/how-to-choose-an-seo-agency/`. Targets "choosing an seo agency" (#10)
   and "how to choose seo company" (#7). Make it clearly for business owners.
2. `/blog/local-seo-auto-repair-shops/`. Targets "seo for auto repair shops"
   (#32, CPC $41). Add the Charlotte auto-glass proof and a link from /local-seo/.
3. `/ai-seo-agency/`. Target "generative engine optimization agency" (difficulty
   43, $26 CPC) in the title and H1. Use the DTC ChatGPT result as proof.
4. `/shopify-seo/`. Target "shopify seo agency / services". Add an internal link
   with that anchor from every Shopify post.
5. `/blog/how-much-does-seo-cost/`. Stop chasing the head term. Re-angle to
   "SEO cost per month for small businesses" and month-to-month pricing models.

**New pages (templates need owner review; they are commercial service pages):**
- `/hotel-resort-seo/` (hotel seo agency: difficulty 24, $38 CPC; resort case
  study);
- `/catering-seo/` (difficulty 20; catering case study);
- auto glass / windshield repair SEO (Charlotte case study).

**New posts (pass the gate first):**
- month-to-month SEO contracts (difficulty 26);
- SEO audit cost;
- industry posts that match a case study.

## Conversion (every page that gets traffic)

- **Mid-article CTA.** Blog posts show a call to action before the third H2:
  AI-search posts offer the AI visibility audit, the rest offer the free SEO
  check. Blog posts also keep the CTA at the end.
- **Clarity tracking.**
  - Events: `lead_seo_checker` (checker form submitted), `audit_popup_open`
    (booking popup opened) and `inline_cta_click`.
  - Every session is tagged with `landing_page` and `page_type`.
  - Leads by landing page = Clarity sessions with those events, filtered by the
    `landing_page` tag.
- Booked calls are confirmed by the owner from the booking calendar. The
  autopilot cannot see the booking widget's own completions.

## Authority (needs a human; the autopilot drafts)

The autopilot drafts these in Needs Human, max 3 a week. In priority order:
1. claim the directory profiles (Clutch, G2, GoodFirms, Sortlist, UpCity,
   Crunchbase) and collect 2–3 real client reviews;
2. a data-study pitch built on the anonymized DTC result (ChatGPT became the #2
   organic source of new customers);
3. inclusion pitches to the listicles AI engines cite;
4. Google Business Profile (Hollywood, FL, as a service-area business) and Bing
   Webmaster Tools.

## Measurement in the Weekly Report

Lead the report with:
- non-brand clicks (28d vs previous 28d);
- leads by landing page (Clarity events);
- pages and queries in positions 4–30 with High/Medium intent (the push list);
- gate results for the topics planned that week.
