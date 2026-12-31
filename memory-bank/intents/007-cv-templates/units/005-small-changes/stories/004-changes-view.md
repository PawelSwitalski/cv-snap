---
id: 004-changes-view
unit: 005-small-changes
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 040-small-changes
implemented: false
---

# Story: 004-changes-view

## User Story

**As a** job seeker
**I want** to see each change and undo it
**So that** I decide what is sent

## Acceptance Criteria

- [ ] **Given** a result, **When** shown, **Then** changed text is highlighted in the preview
- [ ] **Given** a change, **When** selected, **Then** I see before and after and can undo, edit or restore it
- [ ] **Given** a suggested removal, **When** I don't accept it, **Then** the text stays
- [ ] **Given** Undo all, **When** clicked, **Then** the CV has the template's text
- [ ] **Given** Download PDF, **When** saved, **Then** it has no highlights

## Technical Notes

- Replaces the current line preview; the panel is 320–600 px wide, so also offer a full tab
- Highlights not by colour alone
- Session restore as today

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Own edit adds an unsupported fact | Flagged, as in the editor |
