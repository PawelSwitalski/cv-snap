---
id: 004-compare-with-original
unit: 004-design-rebuild
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 038-design-rebuild
implemented: false
---

# Story: 004-compare-with-original

## User Story

**As a** job seeker
**I want** to see the rebuilt CV next to my original
**So that** I can spot differences

## Acceptance Criteria

- [ ] **Given** a rebuilt draft, **When** opened, **Then** original and rebuilt pages are side by side at the same scale, with an overlay
- [ ] **Given** the draft, **When** I haven't clicked Use this template, **Then** it can't be used for a CV
- [ ] **Given** Use this template, **When** clicked, **Then** it's saved and I'm offered to make it the default

## Technical Notes

- A panel in the editor page
- Drawing the original PDF needs `pdfjs-dist` in the extension (today a dev dependency) or page images

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Page counts differ | Shown clearly; the user can continue |
