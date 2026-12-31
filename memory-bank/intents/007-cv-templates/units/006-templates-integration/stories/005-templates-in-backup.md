---
id: 005-templates-in-backup
unit: 006-templates-integration
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 042-templates-integration
implemented: false
---

# Story: 005-templates-in-backup

## User Story

**As a** job seeker
**I want** my templates in the backup
**So that** I can move to another computer

## Acceptance Criteria

- [ ] **Given** a backup, **When** imported on a clean profile, **Then** templates, drafts and the default are restored
- [ ] **Given** Include photo is off, **When** exported, **Then** no template has a photo
- [ ] **Given** backups from 0.1.x and 0.2.x, **When** imported, **Then** they still work
- [ ] **Given** the same template on both sides, **When** imported, **Then** the later version is kept

## Technical Notes

- Optional `templates` field with its own schema version, like `history`
- History entries carry their stored design too

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| One damaged template | Skipped and reported; the rest is imported |
