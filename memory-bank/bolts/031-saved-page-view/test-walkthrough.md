---
stage: test
bolt: 031-saved-page-view
created: 2026-12-31T14:55:09Z
---

## Test Report: 001-saved-page-view (bolt 031)

### Summary

- **Unit tests**: 1417 passed, 1 skipped (1418); 5 new
- **E2E (Chromium)**: 3/3 passed; the history test has one new step
- **Typecheck, lint, format**: clean
- **Coverage**: not measured (its thresholds cover `shared/` and `native-host/`, both unchanged)

### Test Files

- [x] `extension/src/features/job-ad/snapshot.test.ts` - inline content allowed for styles only; no `crossorigin` links; cleaning twice changes nothing
- [x] `extension/src/features/history/SavedPage.test.tsx` - a 0.2.1 page gets the current policy; the stored file is unchanged
- [x] `e2e/tests/history.spec.ts` - computed colours in the saved page, for a new entry and a 0.2.1 one; no script runs
- [x] `e2e/harness/history.ts` - reads and replaces a stored page copy
- [x] `e2e/fixtures/pages/job-ad.html`, `site.css` - one colour each from `<style>`, a `style` attribute and a linked stylesheet with `crossorigin`

### Acceptance Criteria Validation

- ✅ **A new saved page applies its `<style>` rules, `style` attributes and linked stylesheets**: E2E
- ✅ **A 0.2.1 entry opens with its inline styles; the stored file is unchanged**: E2E and unit
- ✅ **An entry restored from an old backup behaves the same**: covered by the same path, since import stores the page unchanged and the viewer cleans it; no separate test
- ✅ **No inline, external or event-handler script runs**: E2E for an inline script; unit tests check that all three kinds are removed; the sandbox is unchanged
- ✅ **The E2E test checks computed colours for a new and an old entry**

### Issues Found

- Cleaning twice swapped the policy and charset tags on pages without a charset. The policy is now
  always the first tag in `<head>`. Fixed.

### Notes

- The new E2E check was also run against the code before this bolt: it fails there (black instead
  of the fixture's colour), so it catches this bug.
- Still to do by hand before release 0.2.2: saved pages from pracuj.pl, justjoin.it, stepstone.de
  and indeed.com.
- The Reader view check of story 004 comes with bolt 032.
