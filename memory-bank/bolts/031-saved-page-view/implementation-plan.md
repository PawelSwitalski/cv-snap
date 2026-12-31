---
stage: plan
bolt: 031-saved-page-view
created: 2026-12-31T14:42:06Z
---

## Implementation Plan: 001-saved-page-view (bolt 031)

### Objective

A job-ad page opened from History shows its styles, both for new entries and for those saved by
0.2.0 and 0.2.1. A browser test keeps it that way.

### Findings (Chromium, 2026-12-31)

- The saved page's own policy has no `style-src`, so every inline `<style>` and `style` attribute is
  blocked. With `'unsafe-inline'` for styles only, they apply; scripts stay blocked.
- A second cause: a stylesheet link with `crossorigin` doesn't load in the sandboxed viewer unless
  its server allows any origin. Without the attribute it loads. The Indeed samples have 12 such
  links per page.

### Deliverables

1. **Policy** (`features/job-ad/snapshot.ts`)
   - `SNAPSHOT_CSP` gains `style-src * data: blob: 'unsafe-inline'`. Nothing else is loosened.
2. **`crossorigin` removed from links** (same file), when the page is cleaned.
3. **Existing entries** (`features/history/SavedPage.tsx`)
   - The stored HTML goes through the same cleaning again when it is opened, so it gets today's
     policy and link fix. The stored file is only read.
   - This also cleans pages from an imported backup, which are shown as they are today.
4. **Tests** (stage 3), including the browser test with styles in the fixture ad.

### Dependencies

- None new. The native host is unchanged.

### Technical Approach

- Cleaning twice must give the same page as cleaning once; a unit test covers this, including an
  entry without a URL.
- The iframe sandbox (no scripts, no same origin) is unchanged and stays the second layer.
- Styles can load images and fonts from any address. The policy already allows this for linked
  stylesheets, so opening a saved page contacts the same kind of servers as before.

### Acceptance Criteria (from stories 001 and 004)

- [ ] A new saved page applies its `<style>` rules, `style` attributes and linked stylesheets
- [ ] An entry with the 0.2.1 policy opens with its inline styles; the stored file is unchanged
- [ ] An entry restored from an old backup behaves the same
- [ ] No inline, external or event-handler script runs
- [ ] The E2E test checks computed colours for a new and an old entry

The Reader view check of story 004 moves to bolt 032, as planned in the story.

### Tests (stage 3)

- `snapshot.test.ts`: policy, `crossorigin`, cleaning twice.
- `SavedPage.test.tsx`: an old entry gets the new policy; nothing is written to the history.
- `history.spec.ts` with a styled `job-ad.html`: computed styles for a new and an old entry, and the
  existing no-script check.
- By hand: saved pages from pracuj.pl, justjoin.it, stepstone.de and indeed.com before the release.
