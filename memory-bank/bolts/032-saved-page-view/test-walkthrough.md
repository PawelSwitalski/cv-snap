---
stage: test
bolt: 032-saved-page-view
created: 2026-12-31T15:21:42Z
---

## Test Report: 001-saved-page-view (bolt 032)

### Summary

- **Unit tests**: 1442 passed, 1 skipped (1443); 25 new
- **E2E (Chromium)**: 3/3 passed; the history test has a new Reader view step and two script-added colours
- **Typecheck, lint, format**: clean
- **Coverage**: not measured (its thresholds cover `shared/` and `native-host/`, both unchanged)

### Test Files

- [x] `extension/src/features/job-ad/page-styles.test.ts` - reading script-added rules; unreadable and disabled sheets; the page isn't changed
- [x] `extension/src/features/job-ad/snapshot.test.ts` - rule order, no break-out from `<style>`, the 5 MB fallback
- [x] `extension/src/features/history/reader-content.test.ts` - finding the ad, blocks, hostile links, skipped parts, saved-text fallback
- [x] `extension/src/features/history/SavedPage.test.tsx` - switching by keyboard; the page stays loaded; no images or frames in Reader view
- [x] `e2e/tests/history.spec.ts`, `e2e/fixtures/pages/job-ad.html` - both features in the real extension

### Acceptance Criteria Validation

- ✅ **Rules from `insertRule` and `adoptedStyleSheets` are in the snapshot**: E2E and unit
- ✅ **An unreadable stylesheet doesn't stop the capture**: unit
- ✅ **Over 5 MB, the page is saved without the added rules**: unit
- ✅ **The live page isn't changed**: unit
- ✅ **Reader view has title, company, link, headings, lists and paragraphs, without menus, banners or forms**: E2E, unit and 32 sample pages
- ✅ **Without a saved page or a match, the saved ad text is shown with line breaks and bullets**: unit
- ✅ **Reader view makes no network request**: E2E
- ✅ **Under 1 s for a 5 MB page**: 0.07-0.6 s for generated pages of 4.7 MB; the capture's cleaning took at most 0.41 s
- ✅ **Keyboard, theme, text size**: unit (keyboard); light and dark checked on screenshots; 16 px text, lines of about 72 characters
- ✅ **Story 004: the E2E test opens Reader view and sees the heading and list**

### Sample Pages (32, Chromium, scripts and network off)

- 30 are read from the page; 2 (stepstone.de) use the saved ad text
- Not shown from the ad text: the title line, and on theprotocol.it one label that isn't on the page

### Issues Found

- A short heading that also occurs inside another word could be left out of the ad. Short lines are
  now matched together with the line after them. Fixed, with a test.
- That fix first took Reader view to about 1.0 s in the slowest 5 MB case; it's limited to lines of
  at most 5 words now, and the case takes 0.6 s.

### Notes

- Script-added styles couldn't be measured on the sample pages, because they are saved files with
  scripts off. The fixture ad covers them.
- Still to do by hand before release 0.2.2: save and open ads from pracuj.pl, justjoin.it,
  stepstone.de and indeed.com.
