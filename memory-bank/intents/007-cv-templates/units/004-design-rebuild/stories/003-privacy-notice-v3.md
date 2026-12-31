---
id: 003-privacy-notice-v3
unit: 004-design-rebuild
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 037-design-rebuild
implemented: false
---

# Story: 003-privacy-notice-v3

## User Story

**As a** job seeker
**I want** to know that my CV's appearance and photo are sent
**So that** I can decide before it happens

## Acceptance Criteria

- [ ] **Given** an existing user, **When** the panel opens after the update, **Then** notice version 3 is shown once
- [ ] **Given** it is not acknowledged, **When** anything is about to be sent, **Then** nothing is
- [ ] **Given** the policy pages, **When** read in EN or PL, **Then** they describe the rebuild, templates and how to delete them

## Technical Notes

- `PRIVACY_NOTICE_VERSION = 3`; update `docs/privacy` and the store privacy answers

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Imported backup from an older version | The notice still has to be acknowledged |
