---
id: 042-templates-integration
unit: 006-templates-integration
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 004-existing-users
  - 005-templates-in-backup
  - 006-templates-e2e
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 041-templates-integration
enables_bolts: []
requires_units:
  - 003-template-editor
  - 004-design-rebuild
  - 005-small-changes
blocks: true
complexity:
  avg_complexity: 2
  avg_uncertainty: 2
  max_dependencies: 2
  testing_scope: 3
---

# Bolt: 042-templates-integration

## Overview

Update path, backup and the E2E flow; ready for 0.3.0.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **004-existing-users**: Update from 0.2.x (Must)
- **005-templates-in-backup**: Templates in the backup (Must)
- **006-templates-e2e**: E2E: the template flow (Must)

## Bolt Type

**Type**: simple-construction-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. plan**: Pending → implementation-plan.md
- [ ] **2. implement**: Pending → source + implementation-walkthrough.md
- [ ] **3. test**: Pending → tests + test-walkthrough.md

## Dependencies

### Requires
- 041-templates-integration

### Enables
- Operations (release)

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
