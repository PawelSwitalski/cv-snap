---
id: 037-design-rebuild
unit: 004-design-rebuild
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 001-rebuild-job
  - 002-text-and-photo-match
  - 003-privacy-notice-v3
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 036-template-editor
enables_bolts:
  - 038-design-rebuild
requires_units:
  - 002-template-core
  - 003-template-editor
blocks: true
complexity:
  avg_complexity: 3
  avg_uncertainty: 2
  max_dependencies: 3
  testing_scope: 2
---

# Bolt: 037-design-rebuild

## Overview

Rebuild a design from a PDF, with complete text, after the new privacy notice.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **001-rebuild-job**: Rebuild job in the helper (Must)
- **002-text-and-photo-match**: Complete text and the photo (Must)
- **003-privacy-notice-v3**: Privacy notice, version 3 (Must)

## Bolt Type

**Type**: simple-construction-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. plan**: Pending → implementation-plan.md
- [ ] **2. implement**: Pending → source + implementation-walkthrough.md
- [ ] **3. test**: Pending → tests + test-walkthrough.md

## Dependencies

### Requires
- 036-template-editor

### Enables
- 038-design-rebuild

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
