---
id: 002-check-changes
unit: 005-small-changes
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 039-small-changes
implemented: false
---

# Story: 002-check-changes

## User Story

**As a** job seeker
**I want** each change to be checked against my profile
**So that** nothing is invented

## Acceptance Criteria

- [ ] **Given** any set of changes, **When** applied, **Then** names, companies, job titles, dates, education, contact details, sections and their order are unchanged
- [ ] **Given** a reworded line that fails today's validator after the retry, **When** applied, **Then** the original wording stays
- [ ] **Given** an order change, **When** checked, **Then** it has exactly the same lines as before

## Technical Notes

- Extend `shared/src/validation`; feedback retry as today
- Property tests for the "unchanged" rules

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Translation | Titles and headings may be translated; names, companies and dates may not change |
