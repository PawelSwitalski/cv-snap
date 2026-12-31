---
intent: 006-readable-saved-page
phase: inception
status: units-defined
created: '2026-12-31T14:06:29Z'
updated: '2026-12-31T14:30:48Z'
---

# Requirements: Readable Saved Page

## Intent Overview

Requested by the user after using the history (2026-12-31): the saved ad page "looks very bad like
without css" and is "not easy to read by human".

Cause, reproduced in Chromium on 2026-12-31: `SNAPSHOT_CSP` (`features/job-ad/snapshot.ts`) has
`default-src * data: blob:` and no `style-src`, so the saved page's own policy blocks every inline
`<style>` and `style` attribute. All 32 sample job pages contain inline styles. The styles are still
in the saved files, so existing entries can be repaired when they are opened.

This intent makes the saved page look like the original and adds a Reader view.
Planned release: 0.2.2, extension only (no host change).

## Business Goals

| Goal | Success Metric | Priority |
|------|----------------|----------|
| A saved ad looks like the ad the user saw | Inline styles apply in new and existing entries | Must |
| A saved ad is easy to read | Reader view shows headings, lists and paragraphs for every entry | Must |

---

## Functional Requirements

### FR-1: Saved pages keep their styles

- **Description**: The saved page's policy allows styles; scripts, plugins, frames, `<base>` and
  forms stay blocked.
- **Acceptance Criteria**:
  - In Chromium, a saved fixture page applies its `<style>` rules, `style` attributes and linked
    stylesheets.
  - The existing "no script runs" test (inline, external, event handler) still passes.
- **Priority**: Must

### FR-2: Existing entries are repaired

- **Description**: Pages saved by 0.2.0 and 0.2.1 get the new policy when opened.
- **Acceptance Criteria**:
  - An entry saved with the old policy opens with its inline styles applied.
  - The stored file is not rewritten; entries restored from an old backup work the same way.
- **Priority**: Must

### FR-3: Styles added by page scripts are saved

- **Description**: Some sites add their CSS from JavaScript, so it is missing from the page's HTML
  (an empty `<style>` or an adopted stylesheet). New snapshots include these rules.
- **Acceptance Criteria**:
  - A fixture page styled through `insertRule` and `adoptedStyleSheets` keeps those styles.
  - The page's own DOM is not changed; stylesheets the browser doesn't let us read stay as links.
  - The 5 MB limit still applies. If only the added rules exceed it, they are left out and the
    page is saved without them.
- **Priority**: Should

### FR-4: Reader view

- **Description**: The saved page has two views: **Original** (default) and **Reader view**. Reader
  view shows the ad's content only, in cv-snap's own typography: title, company, link to the ad,
  then headings, paragraphs and lists.
- **Acceptance Criteria**:
  - The view switches in one click, without a network request made by Reader view.
  - Headings and lists of the ad stay headings and lists; menus, cookie banners and forms are left
    out.
  - Entries without a saved page (too large, not available, manual selection text) open in Reader
    view, built from the saved ad text with its line breaks and bullets.
  - If the ad can't be found in the saved page, Reader view uses the saved ad text.
  - Text is at least 16 px, at most about 75 characters per line, and follows the light or dark
    theme.
  - English and Polish UI; usable by keyboard.
- **Priority**: Must

---

## Non-Functional Requirements

| Requirement | Metric | Target |
|-------------|--------|--------|
| Security | Scripts run from a saved page | 0; the iframe sandbox is unchanged; Reader view inserts no HTML from the page unsanitised |
| Performance | Time to show Reader view for a 5 MB page | < 1 s on the reference laptop |
| Compatibility | History entry schema | Stays at version 1, no migration |
| Testing | E2E in Chromium | Asserts a computed style in a saved page (unit tests can't see this bug) |

## Constraints

- Linked stylesheets and images still load from the original site, so offline or after the site
  removes them the Original view can look different. Reader view is the offline-safe one. Storing
  copies of these files is out of scope.

## Assumptions

| Assumption | Risk if Invalid | Mitigation |
|------------|-----------------|------------|
| Inline styles are the main cause on the user's sites | Some sites still look wrong | FR-3; check pracuj.pl, justjoin.it, stepstone.de and indeed.com by hand before release |

## Open Questions

| Question | Owner | Due Date | Resolution |
|----------|-------|----------|------------|
| Which view opens first? | user | 2026-12-31 | Original, with a Reader view button (accepted) |
