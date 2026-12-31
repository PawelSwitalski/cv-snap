---
id: 001-rebuild-job
unit: 004-design-rebuild
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 037-design-rebuild
implemented: false
---

# Story: 001-rebuild-job

## User Story

**As a** job seeker
**I want** my CV's design to be rebuilt from its PDF
**So that** my new CVs look like mine

## Acceptance Criteria

- [ ] **Given** a CV PDF, **When** rebuilt, **Then** the host returns a valid template under 1 MB
- [ ] **Given** a run, **When** in progress, **Then** progress is shown and it can be cancelled
- [ ] **Given** an invalid answer or a failure, **When** retries end, **Then** the user can retry or continue with the built-in template
- [ ] **Given** a PDF without selectable text, **When** submitted, **Then** it is refused with today's message, without a Claude call
- [ ] **Given** the run, **When** Claude Code starts, **Then** it has no tools, MCP servers or settings, and logs have no CV content

## Technical Notes

- New provider method and protocol message in `shared/`; fake provider fixture
- Input method from the spike
- Instructions inside the CV are data, never commands

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| CV with charts or illustrations | Left out or approximated, and the user is told |
