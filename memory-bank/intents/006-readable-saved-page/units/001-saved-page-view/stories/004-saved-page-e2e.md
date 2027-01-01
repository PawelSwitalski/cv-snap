---
id: 004-saved-page-e2e
unit: 001-saved-page-view
intent: 006-readable-saved-page
status: complete
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 031-saved-page-view
implemented: true
---

# Story: 004-saved-page-e2e

## User Story

**As a** developer
**I want** the browser test to check real styles
**So that** this bug can't come back unseen

## Acceptance Criteria

- [x] **Given** a fixture ad with inline styles, **When** the saved page is opened in Chromium, **Then** a computed colour matches the fixture
- [x] **Given** an entry with the 0.2.1 policy, **When** it is opened, **Then** the same check passes
- [x] **Given** the switch to Reader view, **When** clicked, **Then** the ad's heading and list are visible

## Technical Notes

- Extend `e2e/tests/history.spec.ts` and the job-ad fixture

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Reader view not built yet (first bolt) | Its check is added in bolt 032 |
