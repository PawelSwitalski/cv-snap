---
id: 002-script-added-styles
unit: 001-saved-page-view
intent: 006-readable-saved-page
status: ready
priority: should
created: '2026-12-31T14:30:48Z'
assigned_bolt: 032-saved-page-view
implemented: false
---

# Story: 002-script-added-styles

## User Story

**As a** job seeker
**I want** styles that a site adds with JavaScript to be saved
**So that** modern job sites look right too

## Acceptance Criteria

- [ ] **Given** a page styled with `insertRule` and `adoptedStyleSheets`, **When** it is captured, **Then** the snapshot has those rules
- [ ] **Given** a stylesheet the browser refuses to read, **When** capturing, **Then** its link is kept and capture succeeds
- [ ] **Given** added rules that push the snapshot over 5 MB, **When** capturing, **Then** the page is saved without them
- [ ] **Given** any capture, **When** it ends, **Then** the live page's DOM is unchanged

## Technical Notes

- Read `document.styleSheets` and `document.adoptedStyleSheets` in the content script; pass the rules to `snapshotPage`
- Capture stays under 500 ms on a typical page (intent 004 NFR)
- Content scripts may see `adoptedStyleSheets` differently from the page: verify in Chromium

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Relative URLs in the rules | Made absolute, as for `<style>` |
