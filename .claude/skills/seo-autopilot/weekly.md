# Weekly Plan (Monday ~06:10 ET, runs before the Daily Run)

Do Step 0 from `SKILL.md`. Merges are not part of this run, so `auto_merge`
does not matter here. If autopilot is OFF, still write the report: reports are
read-only. Skip only the planning writes.

## 1. Collect data (each source is optional; note what was missing)
- **GSC:** `node scripts/seo/gsc.mjs report --out /tmp/gsc.json` gives clicks,
  impressions, CTR and position for the last 28 days vs the previous 28, plus
  top queries, top pages, striking-distance queries (pos 5–20, impressions ≥ 20),
  pages losing clicks, and high-impression/low-CTR pages.
- **SearchAtlas** (hosted MCP via `scripts/seo/searchatlas.mjs`; needs
  `SEARCHATLAS_API_KEY` and network access to `mcp.searchatlas.com`):
  1. `node scripts/seo/searchatlas.mjs tools --grep "visib|llm|rank|keyword|otto|backlink" --out /tmp/sa-tools.json`
     discovers the available tools and their input schemas. The catalogue
     changes, so always discover first.
  2. riseridge.io projects in SearchAtlas (set up 2026-10-15):
     - LLM Visibility: project `0a31b563-2b45-4b61-b56b-f3227373b4cd`
       (`llmv_*` tools);
     - Rank Tracker: project `88687`, "riseridge.io (Google US)", 27 keywords
       (`krt_*` tools).

     Use these IDs directly. If one stops resolving, find it again with
     `llmv_list_projects` / `krt_list_projects`; never create a new project.
  3. Call the relevant tools for riseridge.io with
     `node scripts/seo/searchatlas.mjs call <tool> '<json args>' --out /tmp/sa-<name>.json`:
     - LLM Visibility: mentions/citations per prompt and engine, plus
       competitors cited;
     - Rank Tracker: positions and top-10 count;
     - OTTO issues;
     - new/lost backlinks.

     Use read-only tools only. Never call tools that create, modify, deploy
     or delete anything in SearchAtlas (e.g. OTTO deploy, project create).
  4. If `scripts/seo/searchatlas.config.json` lists `calls`, you can run
     `node scripts/seo/searchatlas.mjs report --out /tmp/sa.json` instead.

  If it prints `skipped` or the host is blocked, use the CSV fallback:
  1. With the Google Drive connector, find the folder
     "RiseRidge SEO / SearchAtlas exports".
  2. Download the CSVs modified in the last 7 days into `/tmp/sa-exports/`.
  3. Run `node scripts/seo/searchatlas.mjs ingest --dir /tmp/sa-exports --out /tmp/sa.json`.

  If neither source has data, leave the SearchAtlas sections empty and keep
  the Needs Human row for SearchAtlas access open.
- **Crawl:** `node scripts/seo/crawl.mjs --base https://riseridge.io --out /tmp/crawl.json`.
- **Clarity (UX signals):** read the last 7 days of **UX Signals (Clarity)**
  rows. Per page, sum Sessions and the click counts, and average scroll depth and
  active time weighted by sessions. Do not call the Clarity API here: the Daily
  Run owns the daily quota. Then join with GSC by path:
  - **Intent mismatch** = a page with GSC clicks and, in Clarity, quickbacks on
    ≥ 20% of sessions, or avg scroll depth < 35% on a post ≥ 1,500 words.
    Searchers land and leave, so the page does not answer the query it ranks for.
  - **Engagement winners** = pages with active time and scroll depth in the
    site's top quartile. These are the internal-link targets and the format to copy.
  - **AI referrals** = the sum of AI referral sessions from the "(site)" rows,
    with the AI sources by name.
- Daily Log rows from the last 7 days, plus the Content Calendar and Backlog
  rows changed this week.

## 2. AI Visibility Log
The tracked prompt set is `docs/ai-visibility-prompts.md`. If SearchAtlas tracks prompts that are not in that file (or misses some), report the mismatch in the Weekly Report and in Needs Human.

Count only the prompts from that file. SearchAtlas can add auto-generated
prompts on its own, and its API cannot delete them. Leave any such prompts
out of the AI Visibility Log and the AI mention rate. Compute the mention rate
yourself as the share of (prompt, engine) pairs, over the prompts in the file,
where RiseRidge is mentioned or cited. The project-level visibility score may
be quoted only when the project's prompts exactly match the file.
Add one row per (prompt, engine) from the SearchAtlas LLM Visibility data, with
Week = this Monday. If SearchAtlas has no LLM data, skip this step and add a
Needs Human row. Never estimate results yourself.

## 2b. Leads and non-brand clicks (lead the report with these)
- **Non-brand clicks:** from the GSC report, total clicks minus clicks on
  queries containing "riseridge" or "rise ridge". Say that anonymized queries
  are counted as non-brand, so this is an upper bound.
- **Leads:** from the **UX Signals (Clarity)** rows and the Clarity dashboard
  data available to the Daily Run, count the sessions with the custom events
  `lead_seo_checker`, `audit_popup_open` and `inline_cta_click`, by the
  `landing_page` tag. If the event counts aren't available through the API,
  say so and add a Needs Human row asking the owner for the week's form
  submissions and booked calls.

## 3. Weekly Report
Create a Weekly Reports row titled "Week of <Monday>" and fill the numeric
properties from data that exists, leaving the rest empty. The page body has
these sections:
1. **Headline:** 3 bullets, the most important movements.
2. **KPIs table:** this week vs last week vs 4 weeks ago (non-brand clicks,
   leads by landing page, clicks, impressions,
   avg position, top-10 keywords, AI mention rate, AI-referral sessions
   (Clarity), avg active time on blog posts (Clarity), posts
   published/refreshed). Clarity history starts 2026-10-16. Weeks before that
   stay empty; don't backfill them.
3. **Shipped:** links to the PRs and pages from the Daily Log.
4. **Winners / losers:** pages and queries.
5. **AI visibility:** prompts where we're cited, prompts where competitors are
   cited instead, and why (which page/source won).
6. **UX signals (Clarity):** intent-mismatch pages, engagement winners, pages
   with rage/dead clicks or script errors, and AI-referral sessions by source.
   Say how many days of data the numbers cover, and treat pages with < 20
   sessions as anecdotal.
7. **Plan for this week:** see step 4.
8. **Needs human:** open items, oldest first.

## 4. Plan the week
Follow `docs/seo-strategy.md` (goals, keyword gate, weekly mix, priority queue).
- Make sure the next 7 days have 2 "New" Content Calendar rows (Mon/Fri), each
  with Status "Planned" and a Target keyword that passes the keyword gate. Run
  `se_lookup_keyword` while planning, and put volume, CPC, difficulty and lead
  intent in Notes. Choose rows by this priority:
  1. a High-intent query where we rank 11–30 and have no dedicated page;
  2. a winnable (difficulty ≤ 30) High-intent query with a matching case study;
  3. a prompt where competitors get cited and we have no matching page;
  4. the strategy's priority queue, then the pre-planned calendar.
  Never plan a Low-intent topic (practitioners, agency owners, tools) or a
  difficulty > 45 head term.
- Mark 1 SEO Backlog row titled "Push: <query> → <page>" (Type "On-page",
  Auto-eligible ✓) as "Next" for Wednesday: the
  High/Medium-intent query with the most impressions at positions 4–30 whose
  page has not been pushed in the last 4 weeks. Create the row if missing, with
  the query, position, impressions and the page in Details.

  Every new row needs a unique Target keyword, Cluster, Intent, Slug and Notes
  (links to include, the angle, the proof point).
- Mark 2 SEO Backlog rows as "Next" for Tue/Thu: a conversion or technical row
  for Tuesday, then a push or refresh row for Thursday. Otherwise prefer: pages
  losing clicks
  (refresh), Clarity intent-mismatch pages (refresh: put the direct answer
  first and match the ranking query's intent), low CTR with high impressions
  (rewrite title/excerpt), then the existing P0/P1 items.
- Add new Backlog rows from crawl warnings, OTTO issues and Clarity signals
  (Source "Crawl" / "SearchAtlas" / "Clarity"), deduplicated against open rows.
  A Clarity refresh row's Details must carry the numbers (sessions, quickback %,
  scroll depth, days covered) and the GSC queries the page ranks for.

## 5. Off-site drafts (Needs Human, max 3 per week)
These need a human, so draft them ready to use, for example:
- a directory profile text (Clutch, G2, GoodFirms, DesignRush);
- a pitch to the author of a "best AI SEO agencies" listicle that AI engines
  cite;
- a helpful Reddit or Quora answer for a question where a competitor is cited;
- a guest-post or HARO/Qwoted pitch.

Put the full draft in "Draft / details" and the target URL in Link. Use facts
from `content/facts.md` only.

## 6. Log
Add a Daily Log row with Routine "Weekly", Outcome "No-op" (no PR), and a
Summary linking the report.
