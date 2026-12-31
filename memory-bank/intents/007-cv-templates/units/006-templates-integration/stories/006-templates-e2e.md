---
id: 006-templates-e2e
unit: 006-templates-integration
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 042-templates-integration
implemented: false
---

# Story: 006-templates-e2e

## User Story

**As a** developer
**I want** the whole flow tested in Chromium
**So that** a release can't break it

## Acceptance Criteria

- [ ] **Given** the fake provider, **When** the test runs, **Then** it covers rebuild → correct → use → generate → undo a change → download → use as template
- [ ] **Given** the downloaded PDF, **When** read, **Then** the undone change is absent and the accepted ones present
- [ ] **Given** CI, **When** pushed, **Then** it runs on Ubuntu with the existing tests

## Technical Notes

- Anonymised CV fixture; extend the fake provider plan

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Existing one-click and history tests | Updated to the new flow, not removed |
