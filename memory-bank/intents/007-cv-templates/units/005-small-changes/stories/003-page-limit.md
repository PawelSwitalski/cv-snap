---
id: 003-page-limit
unit: 005-small-changes
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 040-small-changes
implemented: false
---

# Story: 003-page-limit

## User Story

**As a** job seeker
**I want** the CV to keep its number of pages
**So that** it still looks like my CV

## Acceptance Criteria

- [ ] **Given** changes that add a page, **When** rendered, **Then** I see which changes make it longer and can undo or shorten them
- [ ] **Given** any CV, **When** rendered, **Then** nothing is left out silently
- [ ] **Given** a GDPR clause setting, **When** it applies, **Then** the clause is added once, not again if the template has one

## Technical Notes

- Replaces `fitToTwoPages` dropping; the limit is the template's own page count
- The clause may need a page of its own: tell the user, don't block

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Longer translated text | Same message; download stays possible |
