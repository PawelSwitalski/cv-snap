---
id: 002-template-store
unit: 002-template-core
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 034-template-core
implemented: false
---

# Story: 002-template-store

## User Story

**As a** job seeker
**I want** my templates and drafts to be kept on this computer
**So that** I can use them for the next ad

## Acceptance Criteria

- [ ] **Given** a saved template, **When** Chrome restarts, **Then** it is there with its photo and thumbnail
- [ ] **Given** templates, **When** one is set as default, duplicated, renamed or deleted, **Then** the others are unchanged
- [ ] **Given** the default is deleted, **When** reading the default, **Then** it is the built-in template
- [ ] **Given** an unreadable record, **When** listing, **Then** it is skipped and reported

## Technical Notes

- Same IndexedDB approach as the history repository
- Drafts and templates are separate states of one record

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Write fails | No partial template is left; the error is reported |
