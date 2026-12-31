---
id: 002-text-and-photo-match
unit: 004-design-rebuild
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 037-design-rebuild
implemented: false
---

# Story: 002-text-and-photo-match

## User Story

**As a** job seeker
**I want** no text to be lost in the rebuild
**So that** I can trust the template

## Acceptance Criteria

- [ ] **Given** a rebuilt template, **When** compared with the PDF's text by code, **Then** every missing line is listed for the user
- [ ] **Given** a missing line, **When** I click Add, **Then** it goes into the section I choose
- [ ] **Given** a PDF with a photo, **When** rebuilt, **Then** the photo is placed as in the original
- [ ] **Given** the 17 sample CVs, **When** rebuilt, **Then** all text is kept or listed, with the same columns and section order

## Technical Notes

- Images can't come back through a host message in full: extract the photo in the extension or send it in parts
- Links template lines to profile IDs

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Photo can't be extracted | The profile photo is used, or the user picks one |
