---
id: 004-existing-users
unit: 006-templates-integration
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 042-templates-integration
implemented: false
---

# Story: 004-existing-users

## User Story

**As a** job seeker
**I want** the update to keep my data and offer my design
**So that** I can switch when I want

## Acceptance Criteria

- [ ] **Given** 0.2.x data, **When** updated, **Then** profile, history and settings are unchanged and the built-in template is the default
- [ ] **Given** a stored original CV, **When** the panel first opens, **Then** Rebuild my CV's design is offered once
- [ ] **Given** an older helper, **When** I rebuild or generate, **Then** I'm asked to update it; history keeps working
- [ ] **Given** a new user, **When** the profile is confirmed, **Then** onboarding offers the rebuild and can be skipped

## Technical Notes

- Existing `HOST_VERSION_MISMATCH` handling
- A 0.2.x session result is discarded, not converted

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Offer dismissed | Still available in Templates → New from PDF |
