---
id: 001-template-format
unit: 002-template-core
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 034-template-core
implemented: false
---

# Story: 001-template-format

## User Story

**As a** developer
**I want** one validated template format shared by host and extension
**So that** rebuild, editor, renderer and tailoring agree

## Acceptance Criteria

- [ ] **Given** a template, **When** parsed, **Then** page, columns, colours, fonts, spacing, sections, headings, decorations and text are validated with zod
- [ ] **Given** a template with scripts, HTML or a remote address, **When** parsed, **Then** it is refused
- [ ] **Given** text in a template, **When** it comes from the profile, **Then** it keeps the profile IDs it states
- [ ] **Given** a two-page CV's template without images, **When** serialised, **Then** it is well under the 1 MB host message limit

## Technical Notes

- In `shared/`, with a `schemaVersion`
- Every text line has a stable ID, used by changes and undo
- Format decided by the spike

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Newer schema version | Refused with a clear message, not half-read |
