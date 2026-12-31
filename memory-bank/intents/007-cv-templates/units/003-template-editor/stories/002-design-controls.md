---
id: 002-design-controls
unit: 003-template-editor
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 036-template-editor
implemented: false
---

# Story: 002-design-controls

## User Story

**As a** job seeker
**I want** to change colours, fonts, spacing and sections
**So that** the template looks the way I want

## Acceptance Criteria

- [ ] **Given** the editor, **When** I change colours, fonts, sizes, spacing, margins or column widths, **Then** the preview shows it
- [ ] **Given** sections, **When** I reorder, rename, hide or move them between columns, **Then** their text is kept
- [ ] **Given** a photo, **When** I replace or remove it, **Then** the layout adapts

## Technical Notes

- Limits on values prevent unreadable or empty pages
- Photo rules as in the profile (JPG or PNG, at most 2 MB)

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Hidden section | Not in the PDF, still in the template |
