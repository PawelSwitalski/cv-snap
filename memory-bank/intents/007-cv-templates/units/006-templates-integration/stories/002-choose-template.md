---
id: 002-choose-template
unit: 006-templates-integration
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 041-templates-integration
implemented: false
---

# Story: 002-choose-template

## User Story

**As a** job seeker
**I want** to pick another template for this ad
**So that** I can fit the CV to the company

## Acceptance Criteria

- [ ] **Given** Generate, **When** shown, **Then** it names the template in use and lets me choose another
- [ ] **Given** a result, **When** I change the template, **Then** changes to matching text are kept and the rest are listed as dropped
- [ ] **Given** a choice for one ad, **When** I open another ad, **Then** the default is used

## Technical Notes

- Match text by profile ID, then by exact text; no Claude call when changing the template

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Template with open flags | Can't be chosen; a link opens the editor |
