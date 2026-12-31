---
id: 001-styles-in-saved-page
unit: 001-saved-page-view
intent: 006-readable-saved-page
status: complete
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 031-saved-page-view
implemented: true
---

# Story: 001-styles-in-saved-page

## User Story

**As a** job seeker
**I want** saved ads to open with their styles
**So that** they look like the page I saw

## Acceptance Criteria

- [x] **Given** a new snapshot, **When** it is opened in Chromium, **Then** its `<style>` rules, `style` attributes and linked stylesheets apply
- [x] **Given** an entry saved by 0.2.0 or 0.2.1, **When** it is opened, **Then** its inline styles apply and the stored file is unchanged
- [x] **Given** a page with inline, external and event-handler scripts, **When** it is opened, **Then** none runs
- [x] **Given** an entry restored from an old backup, **When** it is opened, **Then** it behaves like an existing entry

## Technical Notes

- Add `style-src * data: blob: 'unsafe-inline'` to `SNAPSHOT_CSP`
- At view time, replace the policy `<meta>` cv-snap wrote with the current one; the iframe sandbox is unchanged
- Consider dropping `crossorigin` from stylesheet links: the sandboxed frame has an opaque origin

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| No policy meta in the stored file | The current policy is added |
| Stylesheet no longer online | Page opens with its inline styles; Reader view is available |
