---
id: 001-editor-page
unit: 003-template-editor
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 036-template-editor
implemented: false
---

# Story: 001-editor-page

## User Story

**As a** job seeker
**I want** to edit a template in a full tab with a live preview
**So that** I see the result at once

## Acceptance Criteria

- [ ] **Given** a template, **When** I click Edit, **Then** a browser tab opens with controls next to the preview
- [ ] **Given** edits, **When** I undo or redo, **Then** each step is reverted or reapplied
- [ ] **Given** edits, **When** the tab is closed and reopened, **Then** the draft is there
- [ ] **Given** no helper, **When** I edit, **Then** everything here works

## Technical Notes

- New extension page, like `history-page`
- English and Polish; full keyboard use

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Same template open in two tabs | The second tab says so and doesn't overwrite the first |
