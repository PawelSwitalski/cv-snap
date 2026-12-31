---
id: 001-change-list
unit: 005-small-changes
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 039-small-changes
implemented: false
---

# Story: 001-change-list

## User Story

**As a** job seeker
**I want** the AI to change only a few texts for the ad
**So that** the CV stays mine

## Acceptance Criteria

- [ ] **Given** a template and an ad, **When** tailored, **Then** the answer is a list of changes: reword a summary line or bullet, reorder bullets in one item, reorder skills in a group, or suggest a removal
- [ ] **Given** nothing to improve, **When** tailored, **Then** the list is empty and the CV is unchanged
- [ ] **Given** an ad in another language, **When** tailored, **Then** the text and headings are translated under the same rules

## Technical Notes

- New prompt and schema; replaces the tailoring plan
- Contact details stay out of the prompt, as today
- Requirements parsing and its cache are unchanged

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Change for an unknown line ID | Dropped and logged without content |
