---
stage: implement
bolt: 032-saved-page-view
created: 2026-12-31T15:15:03Z
---

## Implementation Walkthrough: 001-saved-page-view (bolt 032)

### Summary

A saved ad now has two views, Original and Reader view. Reader view shows only the ad, in cv-snap's
typography. New snapshots also keep the styles a site adds with JavaScript.

### Structure Overview

- **Capture**: the content script reads the script-added styles from the live page, and the snapshot
  cleaning puts them back into the copy.
- **Reader content**: finds the ad in the saved page by comparing it with the saved ad text, and turns
  it into plain blocks of text. Without a match, the blocks come from the saved ad text.
- **Reader view**: builds its own elements from those blocks; no HTML of the page is passed on.

### Completed Work

- [x] `extension/src/features/job-ad/page-styles.ts` - reads script-added styles
- [x] `extension/src/features/job-ad/removed-elements.ts` - list of elements a snapshot never keeps, now shared
- [x] `extension/src/features/job-ad/snapshot.ts` - adds those styles; leaves them out over 5 MB
- [x] `extension/src/entrypoints/job-ad.content.ts` - passes the styles at capture
- [x] `extension/src/features/history/reader-content.ts` - finds the ad and makes the blocks
- [x] `extension/src/features/history/ReaderView.tsx` - shows the blocks
- [x] `extension/src/features/history/SavedPage.tsx` - view switch; text-only entries use Reader view
- [x] `extension/public/_locales/en` and `pl` - view names

### Key Decisions

- **The original page stays loaded while Reader view is shown**, so switching back keeps the position.
- **The view is not remembered**: each saved page opens in Original.

### Deviations from Plan

- **Ad matching** was "the smallest part with at least 90% of the lines". On the sample pages that
  could drop a short section outside the chosen part, and failed for ads saved as one long line.
  Now the text is compared in pieces of 12 words, the page must have 90% of them, and the chosen
  part must have **every** piece the page has.

### Dependencies Added

None.

### Developer Notes

- 32 sample job pages in Chromium: 30 are read from the page, 2 (stepstone.de) from the saved ad
  text. Nothing of the ad text was lost except the page's title line and one label that isn't
  visible on the page. Capture took at most 108 ms and Reader view at most 30 ms.
- On theprotocol.it, technologies are separate paragraphs in the page's HTML, so they show one per
  line.
