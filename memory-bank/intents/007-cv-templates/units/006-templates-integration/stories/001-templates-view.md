---
id: 001-templates-view
unit: 006-templates-integration
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 041-templates-integration
implemented: false
---

# Story: 001-templates-view

## User Story

**As a** job seeker
**I want** one place for my templates
**So that** I can manage them easily

## Acceptance Criteria

- [ ] **Given** templates and drafts, **When** I open Templates, **Then** I see a thumbnail, name and last-changed date for each
- [ ] **Given** an item, **When** I use its menu, **Then** I can edit, set as default, duplicate, rename or delete it, with confirmation to delete
- [ ] **Given** New from PDF, **When** I pick a CV, **Then** the rebuild starts

## Technical Notes

- Fourth view next to Generate, History and Settings; check the header at 320 px

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Only the built-in template | A short text invites New from PDF |
