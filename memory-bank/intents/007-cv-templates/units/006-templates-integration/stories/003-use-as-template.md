---
id: 003-use-as-template
unit: 006-templates-integration
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 041-templates-integration
implemented: false
---

# Story: 003-use-as-template

## User Story

**As a** job seeker
**I want** to start a template from a CV I sent
**So that** I don't repeat my work by hand

## Acceptance Criteria

- [ ] **Given** a CV tailored from this release on, **When** I click Use as template, **Then** a draft opens at once with its exact design and text, without Claude
- [ ] **Given** an own CV or an older entry, **When** clicked, **Then** it is rebuilt from its PDF and opens in the comparison
- [ ] **Given** the draft, **When** I edit it or delete the entry, **Then** the other is unchanged
- [ ] **Given** no helper, **When** an entry needs rebuilding, **Then** the button explains that the helper is required

## Technical Notes

- Store the design and text with each new entry, as an optional file; history schema stays at version 1
- Count it in "space used"; own-CV entries drop it when replaced

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Entry text no longer matches the profile | Flagged in the editor |
