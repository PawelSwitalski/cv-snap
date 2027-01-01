---
id: 003-reader-view
unit: 001-saved-page-view
intent: 006-readable-saved-page
status: complete
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 032-saved-page-view
implemented: true
---

# Story: 003-reader-view

## User Story

**As a** job seeker
**I want** a clean, readable version of the saved ad
**So that** I can prepare for an interview without the site's clutter

## Acceptance Criteria

- [x] **Given** a saved page, **When** I click Reader view, **Then** I see title, company, link and the ad with its headings, lists and paragraphs, without menus, banners or forms
- [x] **Given** an entry without a saved page, **When** I open it, **Then** Reader view shows the ad text with its line breaks and bullets
- [x] **Given** a page where the ad can't be found, **When** I open Reader view, **Then** the saved ad text is shown
- [x] **Given** Reader view, **When** it is shown, **Then** no network request is made and it renders in under 1 s for a 5 MB page
- [x] **Given** either theme and language, **When** I use the keyboard, **Then** I can switch views; text is at least 16 px and lines at most about 75 characters

## Technical Notes

- Readability (`@mozilla/readability`) is already a dependency
- Map the result to React elements from an allow-list (headings, p, ul/ol/li, strong/em, links); never insert page HTML
- Original is the default view

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Manual selection | Reader view shows the selected text |
| `javascript:` link | Shown as plain text |
