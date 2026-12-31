---
id: 004-built-in-template
unit: 002-template-core
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 035-template-core
implemented: false
---

# Story: 004-built-in-template

## User Story

**As a** job seeker
**I want** the current cv-snap design to stay available
**So that** nothing changes until I choose my own template

## Acceptance Criteria

- [ ] **Given** a profile, **When** the built-in template is used, **Then** it has the design of 0.2.x
- [ ] **Given** the built-in template, **When** I try to delete it, **Then** it can only be duplicated
- [ ] **Given** the profile changes, **When** the built-in template is used, **Then** it shows the current profile

## Technical Notes

- Built from the profile at use time; replaces `CvDocument` once equal

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Profile with more than two pages of content | Rendered in full; the page rule of story 005/003 applies |
