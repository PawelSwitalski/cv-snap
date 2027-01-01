---
stage: plan
bolt: 032-saved-page-view
created: 2026-12-31T15:12:18Z
---

## Implementation Plan: 001-saved-page-view (bolt 032)

**Goal:** any saved ad can be read as a clean page, and sites that add their styles with JavaScript keep them. Extension only; no new packages, permissions or history migration.

### Script-added styles (new saves only)
- Tested in Chromium: the content script can read both kinds of hidden styles, rules added to an empty `<style>` and adopted stylesheets.
- At capture, `job-ad.content.ts` reads these rules and passes them to `snapshotPage`. The live page isn't changed.
- Rules go back into the `<style>` they came from; adopted ones go at the end of `<head>`. Order matters in CSS.
- Styles the browser won't let us read keep their link, as today.
- If the added rules push the page over 5 MB, it's saved without them.
- Ads already in your history can't gain these styles, because they were never saved. Reader view is the answer there.

### Reader view
- Two buttons at the top of the saved page: **Original** (default) and **Reader view**.
- It shows title, company, link to the ad, then headings, paragraphs and lists in cv-snap's own style.
- **Finding the ad:** Readability alone isn't safe; earlier tests saw it drop the requirements on 17 of 22 real pages.
- So the ad text already saved with each entry is the reference: use the smallest part of the page that contains at least 90% of its lines.
- If no part does, show the saved ad text, with `- ` lines as lists and line breaks kept.
- Text-only entries (too large, selection, no copy) open directly in Reader view, with today's explanation.
- **Security:** no HTML from the page is inserted. Only headings, paragraphs, lists, bold, italic and `http(s)` links are rebuilt as our own elements; no images, no network requests.
- Text 16 px or larger, lines up to about 75 characters, light and dark theme, English and Polish, full keyboard use.

### Order of work
1. Style capture in `snapshot.ts` and the content script.
2. New `features/history/reader-content.ts`: finds the ad and turns it into plain blocks.
3. New `ReaderView.tsx`, and the view switch in `SavedPage.tsx`.
4. Tests, then the walkthrough and test report, with your approval after each stage.

### How we'll know it works
- Unit tests: rule order, unreadable styles, the 5 MB fallback, ad matching, hostile HTML and links.
- Chromium test: script-added colours survive in the saved page; Reader view shows the ad's heading and list and makes no requests.
- Your 32 sample job pages: count how many get a structured Reader view and how many fall back to text. The 90% limit is tuned on this result.
- Timing: Reader view under 1 s for a 5 MB page; capture under 500 ms.

### Not included
- Styles inside web components (shadow DOM), and offline copies of images or linked stylesheets.
- The check on live job sites stays a manual step before 0.2.2.
