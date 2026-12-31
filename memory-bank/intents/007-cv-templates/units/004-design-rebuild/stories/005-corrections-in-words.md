---
id: 005-corrections-in-words
unit: 004-design-rebuild
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 038-design-rebuild
implemented: false
---

# Story: 005-corrections-in-words

## User Story

**As a** job seeker
**I want** to tell Claude what is wrong
**So that** I don't have to find the right control

## Acceptance Criteria

- [ ] **Given** "make the left column narrower", **When** sent, **Then** the draft changes and the preview updates
- [ ] **Given** a correction, **When** I undo it, **Then** the earlier draft is back
- [ ] **Given** a correction, **When** applied, **Then** CV text changes only if I asked for it, and facts are checked as in the editor
- [ ] **Given** no helper, **When** I open the editor, **Then** the field says the helper is required

## Technical Notes

- Claude returns template data, validated like a rebuild

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Request that can't be done | A short explanation, draft unchanged |
