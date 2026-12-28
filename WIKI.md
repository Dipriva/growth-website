# growth-website wiki

`AGENTS.md` comes first. This wiki is the background behind it. If the two disagree, `AGENTS.md` wins.

## Protocol

Every AI working in this repo follows these steps before any task.

1. Read `AGENTS.md`, then this whole wiki.
2. Verify it against `git log` and the open PRs (`gh pr list --repo Dipriva/growth-website`). Fix every disagreement before you start. The repo wins over the wiki.
3. Update this wiki before ending any session that changed code, config or state.
4. Sign and date-stamp every entry with agent name, machine, date and why. Format: `[2026-12-24, Claude Code on M5] Changed X because Y`. For a recorded fact, the why is its source.
5. Keep this file under 200 lines. Shorten old Session log entries first.
6. Never delete a locked decision or a dead end without Manny's word. Mark it SUPERSEDED, sign the mark, and leave the entry in place.
7. Mark anything you could not verify UNVERIFIED. Never put secrets, tokens, passwords or personal data in this file.

This repo is public. Write only what may be public here.

## What this is

[2026-12-24, Claude Code on M5] Section written from `site/README.md`, `docs/HANDOFF.md`, `docs/LAUNCH-RUNBOOK.md`, `.github/workflows/`, `site/wrangler.jsonc` and the last 30 commits at 740a290, because this wiki is new.

- **Purpose:** the website of Dipriva Consulting Group, https://www.dipriva.com, in English and Spanish, with the blog.
- **The live site:** the Astro project in `site/`. Blog posts are Markdown in `content/blog/` (English) and `content/blog/es/` (Spanish).
- **The old site:** the React app in the root (`client/`, `server/`, `drizzle/`, `shared/`). It is kept only as the rollback copy on GitHub Pages.
- **Runs at:** Cloudflare Workers static assets. Worker `dipriva-site` serves www.dipriva.com through a route, and `dipriva-site-qa` serves qa.dipriva.com behind a login.
- **Deployed by:** "Deploy production site" (`.github/workflows/site-production-deploy.yml`), on every merge to `main` that touches `site/` or `content/blog/`. "Deploy QA site" is started by hand.
- **Depends on:** Cloudflare, the `dipriva-leads` Worker for the lead forms, the `dipriva-chat` Worker for the assistant Lea, and Microsoft Bookings on the schedule page.
- **Depended on by:** the pages listed in section 8 of `docs/HANDOFF.md`, which other systems link to: `/strategy`, `/startup`, `/ai-automation`, `/schedule`, `/privacy`, `/unsubscribe/`, `/stop-emails/`, `/es/no-mas-correos/`, `/downloads/`.
- **Check before committing:** in `site/`, `npm ci && npm run build`. It runs the brand gate, the lead form check and the blog gate. Node 22.12 or newer.
- **Secret names:** `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `TEAMS_SOCIAL_WEBHOOK_URL`.
- **Read next:** `.claude/skills/publish-blog/SKILL.md` before touching a post, `docs/HANDOFF.md` for decisions.

## The new site at a glance, since December 26, 2026

[2026-12-26, Claude in the claude.ai app, cloud workspace] Section written because Manny asked for the new website, its tone and its brand to be documented in one place. The entries below carry the details and the sources.

| | The old site | The new site |
|---|---|---|
| Message | "We engineer operational clarity" | "You already pay for the tools. Put them to work." The line under it says we tell you in writing if you don't need us. Never cut that line: any software vendor could run the headline alone |
| For whom | Companies with 10 to 500 employees | Owner-led businesses, online or in person. No trade is the whole audience, and the site is not tied to West Michigan |
| First step | A strategy session | The free Tools Check: one tool, 30 minutes, online, and one of five answers in writing |
| Help after it | Corporate strategy, startup operations, AI automation | "You do it" (90-Day Plan), "We do it together" (Private Build Session, in person), "We do it for you" (Setup, then Monthly Care). The Owner Workshop beside them, in person, with a list and no date |
| Pages | Three service pages and a founder page | `/tools-check/`, `/solutions/`, `/services/`, `/workshop/`, `/free-tools/`, `/about/` with the founder, `/schedule/`, `/industries/west-michigan/`, `/blog/`, `/terms/`, `/accessibility/`, each in English and Spanish |
| Voice | Formal, for executives | Plain and owner first: the answer first, one thing to do, no shame, no scare. Spanish says "tú" |
| Past work | Client figures | Told in words, with no figures and no client named in the text |
| Booking | One page, in English | Dipriva Appointments and Dipriva Citas, one per language, open 30 days ahead, with the terms linked |
| Access and terms | No page for either | An accessibility page and a terms page, in both languages. Every page has to pass an automatic WCAG 2.2 A and AA test before a change can merge |
| Chat | Spoke for the old offer | Lea speaks for the Tools Check and the workshop, and hands money questions to a person |
| Look | Navy, cream, Playfair Display | The same, on purpose. The words changed and the homepage got shorter. No photo |
| Never on it | | A price, a promised result, a client figure, "10 to 500 employees", "strategy session", "2 business days" |

**Tone and brand.** The `dipriva-brand` skill is the standard and wins over anything here. Service names never change: Tools Check is "Revisión de Herramientas Digitales", and the first mention in Spanish says "herramientas digitales".

## Direction: what the blog is about, since December 26, 2026

[2026-12-26, Claude in the claude.ai app, cloud workspace] Section written because Manny asked for blog posts to follow the new direction from here on. Source: the brand standards he approved in December 2026 (the `dipriva-brand` skill, and `design/voice.md` in DiprivaOps). If this section and the skill disagree, the skill wins. The social repo's wiki carries the same direction for posts.

- **One post answers one question an owner would ask about a tool they already pay for.** The owner usually has fewer than 50 people and is anywhere in the USA or its territories.
- **Four topics, the same as on social:** Turn this on. Leave this off. Say it in both languages. From the Tools Check.
- **The title is the question or the task, in the owner's words.** "How to check if your booking page answers in Spanish," not "Multilingual engagement strategy."
- **The outline:** the answer in the first two sentences. How to check it yourself. The steps. What to do if the tool can't do it. When you don't need us. One thing to do this week.
- **Every setting, price and figure from outside has a source**, read the same day. A setting comes from the tool's own help page.
- **Spanish the same day,** in "tú," written fresh and not translated line by line.
- **What we stopped writing:** frameworks, governance, "architecture," B2B scale, and news with nothing to do about it. The six posts in `NOT_RECOMMENDED` (`site/src/lib/blog.ts`) are the old kind. Never use one as a model.
- **Ideas to start with** (not assigned, not promised): how to test your booking page in 10 minutes; what to check before you turn on AI replies in your email; how to write an automatic reply in both languages; which alerts to turn off first; how to find duplicates in your customer list; what to ask before you pay for an add-on; how to tell if a reminder really goes out; what to cancel after you read your card statement.

## Locked decisions

- [2026-12-27, Claude in the claude.ai app, cloud workspace] 2026-12-27: `AGENTS.md` comes before this wiki, here and in every Dipriva repo. It holds rules only and stays under 200 lines, and the notes stay here. Source: Manny, in the chat of December 27, 2026.
- SUPERSEDED [2026-12-26, Claude in the claude.ai app, cloud workspace]: the new site speaks to owner-led businesses and names no company size. Source: the new homepage copy Manny reviewed on 2026-12-25. The original entry: [2026-12-24, Claude Code on M5] 2026-10-13: the audience is companies with 10 to 500 employees, larger ones welcome. Never write "10 to 50". Source: `docs/HANDOFF.md`, D1; `.claude/skills/publish-blog/SKILL.md`.
- [2026-12-24, Claude Code on M5] 2026-10-13: the public contact is support@dipriva.com. Source: `docs/HANDOFF.md`, D4; commit c310cd2.
- [2026-12-24, Claude Code on M5] 2026-10-13: Clarity and Google Ads stay in the privacy policy as "may use". Turning either on also means changing the consent banner. Source: `docs/HANDOFF.md`, D3.
- SUPERSEDED in part [2026-12-26, Claude in the claude.ai app, cloud workspace]: every post still has a Spanish version, now in "tú", like the rest of the site. Older posts keep "usted" until a whole page is changed. The privacy policy and the client intake form stay formal. Source: Manny, 2026-12-25; the voice standards in DiprivaOps `design/voice.md`. The original entry: [2026-12-24, Claude Code on M5] 2026-10-13: every blog post has a Spanish version, in formal "usted". Source: `docs/HANDOFF.md`, D6.
- [2026-12-24, Claude Code on M5] No em dashes and no banned terms. The build fails on both. Source: `site/README.md`.
- [2026-12-24, Claude Code on M5] Every outside figure in a post needs a source page with the exact sentence. Never weaken the gate or add a new slug to its baseline. Source: `.claude/skills/publish-blog/SKILL.md`.
- [2026-12-24, Claude Code on M5] Blog slugs are permanent. Source: `.claude/skills/publish-blog/SKILL.md`.
- [2026-12-24, Claude Code on M5] Lead page addresses and `/schedule/` stay where social posts link to them, and every internal link ends in a slash. Source: `site/README.md`.
- [2026-12-24, Claude Code on M5] Lea always says it is an AI assistant. Source: `site/README.md`.
- [2026-12-24, Claude Code on M5] 2026-10-21: the wording for social post review is automated checks, staff review, and hold or veto before publishing. Source: commits 62fe9d0 and 76a4da0.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The offer is the free Tools Check, then a 90-Day Plan, a Private Build Session, or Setup and Monthly Care, plus the Owner Workshop. Prices never appear on the site or in its data. Past work is told in words: the four old client figures are off every page. Source: the "Dipriva Site Copy" document Manny reviewed in December 2026.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The founder page is part of `/about/` and the three service pages are one `/services/` page. Old addresses redirect for good; `MOVED` in `site/src/lib/internalLinks.mjs` is the one list. Source: the same document.
- [2026-12-24, Claude Code on M5] Blog work goes on a `claude/blog-<slug>` branch with one pull request. Never push to `main`. Source: `.claude/skills/publish-blog/SKILL.md`.

## Current state

- [2026-12-27, Claude in the claude.ai app, cloud workspace] This repo moves from Manny's personal account, where it was `mdipresreyes-lab/dipriva-website`, to the Dipriva organization as `growth-website`. The old address forwards. Never create a repo under the old name, because that cuts the forwarding for good. The Worker `dipriva-site` and the web address keep their names. Written before the move, to be merged after it. Source: Manny, in the chat of December 27, 2026.
- [2026-12-24, Claude Code on M5] Live since 2026-10-13. A merge to `main` that touches the site or blog has deployed itself since 2026-11-01. The latest deploy succeeded on 2026-12-24. Source: `docs/HANDOFF.md`, commit 6006c4f, the workflow runs.
- [2026-12-24, Claude Code on M5] 16 posts in English and 16 in Spanish. The newest is the insurer AI checklist, merged 2026-12-24.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The new site is live since 2026-12-26, 9:37 a.m. Detroit time, through pull request 44, which also closed 36 and 43. The deploy and its live smoke test passed. 37 (one diagram per post) is still open and touches posts that 44 edited, so expect a small conflict there. Source: the run of "Deploy production site" on f4a0b5f.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Launch order, kept for the next change that spans repos: the `dipriva-leads` and `dipriva-chat` Workers first (Manny deployed both from his M5 at 9:34 a.m.), then this site. The Owner Workshop form needs the `/workshop` route on `dipriva-leads`; without it the form shows the email address instead. The chat greeting in `site/src/lib/copy.ts` must match the `dipriva-chat` Worker word for word.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Lea's own links can be tapped, through `site/src/scripts/chat-links.ts`: pages on dipriva.com, the two calendars and the support address. Any other address stays plain text on purpose, because the reply comes from a model. Before this, every address printed as plain text and the calendar address ran off the bubble. Source: a live test of the chat on 2026-12-26.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The twelve files in `site/public/downloads` were rebuilt in dipriva-social (`npm run downloads`): they point to the Tools Check, and the Spanish ones say "tú" and match the previews on the Spanish pages word for word. Rebuild there and copy here; never edit them here. Rebuilt a second time the same day for screen readers: the PDFs had the title "Remotion Bundle", the Spanish ones said they were English, and none had headings or tables. A test in dipriva-social now holds that.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Accessibility: all 70 pages pass the automatic WCAG 2.2 A and AA test, plus keyboard, 400% zoom, 320 px, contrast and motion checks. `npm run check:a11y` runs inside the required `build` check, so a page or post with a problem cannot merge. Three things look odd and are on purpose: the hero lines rest after 4.2 seconds (WCAG 2.2.2), the header and the Book bar stop floating on very short screens, and the privacy box comes right after the skip link. Not tested: someone who uses a screen reader every day, and the Microsoft calendar and form. Source: the tests of 2026-12-26.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] `/accessibility/` and `/es/accesibilidad/` say what was tested and when. Change the date only after a full new test, and never write "compliant". The page offers captions, an interpreter, large print or a step-free room on request, so a workshop needs a step-free room.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] `/terms/` and `/es/terminos/` are the terms for the free Tools Check and the workshop list, linked from the footer and from the Terms field of both Microsoft booking pages (Dipriva Appointments and Dipriva Citas). Manny read and approved the words on 2026-12-26; no lawyer has. Change them only with him, in both languages, with a new date. Paid work never runs on them. The site has 64 pages in the sitemap with these two.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Privacy policy: Manny approved the Tools Check and workshop edits, and a third change the same day. The policy no longer says staff reviews each social post. It says staff can hold or veto it before it is published, because scheduled posts go out on automatic checks. Source: his messages of 2026-12-26 and the note at the top of `site/src/lib/legal.ts`.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The workshop form works from a phone: Manny signed up at 11:54 a.m. and the row is in the database. Waiting for Manny: a read of the Spanish by someone bilingual, and what to do with six older posts (`NOT_RECOMMENDED` in `site/src/lib/blog.ts`). They stay live and unlisted from the "read next" cards until the Search Console numbers are in.
- [2026-12-25, Claude Code on M5] Branch `claude/agents-txt` adds `/agents.txt` and `/.well-known/agents.txt`, generated by `site/src/pages/agents.txt.ts`, and redirects `/agent.txt`. It lists only pages and feeds that work with a plain GET, never the lead forms. The format is an Internet-Draft that expired 2026-12-14, and no AI provider is known to read it. Source: https://datatracker.ietf.org/doc/draft-car-agents-txt-wellknown/, read 2026-12-25.
- [2026-12-24, Claude Code on M5] The 30-day column of the search baseline table in `docs/HANDOFF.md` is still empty. The 90-day check is due 2027-01-11. SUPERSEDED [2026-12-26, Claude in the claude.ai app, cloud workspace]: the new site restarted the clock. See the next entry.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Search checks after the relaunch: January 2, January 25, February 24 and March 26, 2027. Bing received all 10 main pages at the launch, and Google has a "New site live" note on its chart. The starting numbers are in Manny's readiness document. Source: the two console reports he pasted, and `docs/HANDOFF.md`, Relaunch of 2026-12-26.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Listings outside the site still show an older street address, and AI tools repeat what listings say. Manny changed Dun & Bradstreet on 2026-12-26, and D&B takes time to show it, so look again on January 2, 2027. He writes to the Hispanic chamber after the holidays. Every listing uses the address in `ADDRESS` in `site/src/lib/site.ts`, word for word. Source: his messages of 2026-12-26 and a web search the same day.
- [2026-12-24, Claude Code on M5] Secret scanning and push protection are on since 2026-12-24.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] `/llms.txt` and `/agents.txt` describe the new pages, and `site/scripts/check-agent-files.mjs` fails the build when an address in them has no page. All of those pages are in this branch.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The Dipriva Studio card moved from the homepage to the end of the Services page, for current clients, with a footer link on every page. It stays on the site because TikTok's app review was open on this date. The Studio section and its link stay in the privacy policy.

## Dead ends

- [2026-12-24, Claude Code on M5] Make.com for publishing posts: stopped on 2026-09-04, and its scenarios were deleted. Source: `.claude/skills/publish-blog/SKILL.md`; `docs/HANDOFF.md`, M4.
- [2026-12-24, Claude Code on M5] The React site: replaced by the Astro site because crawlers got an empty page shell and stale copies. Source: `docs/HANDOFF.md`, section 7.
- [2026-12-24, Claude Code on M5] Ranking for the bare word "dipriva": search engines rewrite it to a drug name. Success is measured on "dipriva consulting" and "dipriva consulting group". Source: `docs/HANDOFF.md`, Search Console and Bing check.
- [2026-12-24, Claude Code on M5] The post "Architect the Micro-Multinational": deleted because it was written for solo founders. Its address redirects. Source: `docs/HANDOFF.md`, D2.

## Gotchas

- [2026-12-27, Claude in the claude.ai app, cloud workspace] **The way back changes with the move.** GitHub does not forward a GitHub Pages site when a repo changes owner, so do not count on the old copy below after the move. Use Cloudflare's own rollback: Workers & Pages, `dipriva-site`, Deployments, Rollback. Source: https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository and https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/, read 2026-12-27.
- [2026-12-24, Claude Code on M5] To roll back the site, delete the route `www.dipriva.com/*` from the Worker `dipriva-site`. The old GitHub Pages site answers again within seconds, without anything published since the launch. Source: `.github/workflows/site-production-deploy.yml`.
- [2026-12-24, Claude Code on M5] `main` is protected. Every change needs a pull request and a green `build` check, with no review required. Source: the repository ruleset, read 2026-12-24.
- FIXED [2026-12-26, Claude in the claude.ai app, cloud workspace]: `site/README.md` and the publishing skill now say that `main` deploys.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] When `dipriva-social` is cloned next to this repo with a changed `config/lead-form.json`, `npm run build` stops at the lead form check until both copies match. GitHub has no such neighbor, so the check there compares only the two copies in this repo.
- [2026-12-24, Claude Code on M5] `DEPLOYMENT.md`, `VERCEL_DOMAIN_CONFIG.md`, `REBRANDING_TODO.md` and `todo.md` describe the old React site.
- [2026-12-24, Claude Code on M5] `site/config/brand-rules.json` is a copy of the social repo's file. Keep both in sync. The build prints a note when they differ. Source: `site/scripts/check-copy.mjs`.
- [2026-12-24, Claude Code on M5] A new English post is also shared on LinkedIn by the social repo's publisher, so merging a post publishes in two places.
- [2026-12-24, Claude Code on M5] If a page blocks automated reading, do not work around it. Cite a readable page that quotes it and tell Manuel. Source: `.claude/skills/publish-blog/SKILL.md`.

## Session log

- [2026-12-28, Claude in the claude.ai app, cloud workspace] Added `/stop-emails/` and `/es/no-mas-correos/`, the page behind the unsubscribe link in our emails, because Manny asked for a working link before the first email to the workshop list. One button posts to the `dipriva-leads` Worker, which makes the links (`growth-social`, README, Unsubscribing). The address holds one person's code, so both pages stay out of search, load no analytics and tell no other page their address. The old `/unsubscribe/` page is for the emails of 2026 and did not change. Order: the database and the Worker first, then this is merged. Checked: the build and its gates, the accessibility test on all 76 pages, the smoke test, and the whole path in a real browser with the real Worker code on a local copy. Not live when this was written. DONE [2026-12-28, Claude in the claude.ai app, cloud workspace]: live since 9:22 a.m. that day. The smoke test after the deploy passed (207 checks), and a real link worked on the live site.
- [2026-12-27, Claude in the claude.ai app, cloud workspace] Added a box to the Owner Workshop form, unticked, for emails about other ways we can help, because the form promised one email only and Manny wants to be able to follow up. He approved the words of the form and of the privacy policy in both languages the same day. The word "once" also came out of the home page and the terms page, which has a new date. Both copies of the lead form match `growth-social` (wording version `2026-12-27-v3`). Order: the `dipriva-leads` Worker is deployed first, then this is merged. Checked: the build and its gates, the accessibility test on all 74 pages, and the form filled in at two sizes in both languages, with the box ticked and not. Not live when this was written.
- [2026-12-27, Claude in the claude.ai app, cloud workspace] Put the rules in `AGENTS.md`, made `CLAUDE.md` one line that loads it, and wrote down the new address and the manager (Growth), because Manny is moving Dipriva's repos to one organization and wants `AGENTS.md` first. Checked this wiki against `git log` and the open pull requests first. One address changed in `.claude/skills/add-client-logo/SKILL.md`. No page changed and nothing was deployed.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Added the at-a-glance table of the new site, because Manny asked for the new website, tone and brand to be documented. Checked it against the live homepage, `site/src/lib` and `git log`; the only open pull request is 37. No page changed.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Published the two terms pages (pull request 50) after Manny approved them. Live check: 195 passed. Both addresses are in Microsoft Bookings too, and customers can now book up to 30 days ahead instead of 14, because 14 days left only four open days over the holidays. Manny approved the four settings and signed in himself; checked on both public pages.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Added the Direction section and the same rules in the publishing skill, because Manny asked for blogs to follow the new direction. Checked this wiki against `git log` and the open PRs first. No page changed.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Tested the whole site for people with disabilities and fixed what failed (hero motion and contrast, form messages, keyboard focus under the Book bar, zoom, chat, downloads), added the accessibility page and the automatic test, because Manny asked if the site is ready for them. Checked this wiki against `git log` and the open PRs first. Published the same day with his yes, through pull request 48, which also carries the old booking link fix of 47.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Pointed the old booking link `/calendar` to the booking page and recorded the relaunch checks, because the search console reports came in and that link was a dead end. Checked 87 older addresses: the only others with nothing behind them are `/approach` and `/inquire`, on purpose.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Made the links in Lea's replies tappable, because the live test after the launch showed the calendar address cut off. Checked at phone width in both languages, light and dark.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Launched the new site after both Workers were live, kept Dipriva Studio on it, and corrected the privacy sentence about social posts, because Manny approved the launch and that change. Checked this wiki against `git log` and the open PRs.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Built the new site (Tools Check, Solutions, Services, Workshop, free worksheets, About, one-path booking, West Michigan) in English and Spanish, and took the old offer out of all 32 posts, because Manny said to build the copy he approved. Checked this wiki against `git log` and the open pull requests first. Nothing was deployed.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Rewrote `llms.txt` and `agents.txt` for the new site, added `site/scripts/check-agent-files.mjs` and four page addresses in `site/src/lib/site.ts`, because Manny asked for both files to match the new copy. Checked this wiki against `git log` and the open pull requests first: no disagreement found. Nothing was deployed.
- [2026-12-25, Claude Code on M5] Added agents.txt, its headers, its redirect and its smoke checks, because Manuel asked for it. Checked this wiki against `git log` and the open PRs first: no disagreement found.
- [2026-12-24, Claude Code on M5] Created this wiki, `CLAUDE.md` and `AGENTS.md` from a fresh read of the repo, because every AI working here needs the same context. No page changed and nothing was deployed.
