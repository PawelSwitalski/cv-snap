---
id: 003-text-and-fact-check
unit: 003-template-editor
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 036-template-editor
implemented: false
---

# Story: 003-text-and-fact-check

## User Story

**As a** job seeker
**I want** to edit the template's text and be told about facts missing from my profile
**So that** my CV stays true and complete

## Acceptance Criteria

- [ ] **Given** text matching the profile, **When** checked, **Then** nothing is flagged
- [ ] **Given** a line with a fact not in the profile, **When** checked, **Then** it is flagged with Add to profile and Change text
- [ ] **Given** Add to profile, **When** I confirm, **Then** the profile has the fact and the flag goes
- [ ] **Given** open flags, **When** I choose Use this template, **Then** I'm told to resolve them first

## Technical Notes

- Reuse the normalisation and validator in `shared/src/validation`; no Claude call
- Test on Polish and English text for false flags

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Profile edited later | Affected templates are checked again before the next use |
