---
id: 041-templates-integration
unit: 006-templates-integration
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 001-templates-view
  - 002-choose-template
  - 003-use-as-template
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 038-design-rebuild
  - 040-small-changes
enables_bolts:
  - 042-templates-integration
requires_units:
  - 003-template-editor
  - 004-design-rebuild
  - 005-small-changes
blocks: true
complexity:
  avg_complexity: 2
  avg_uncertainty: 2
  max_dependencies: 2
  testing_scope: 2
---

# Bolt: 041-templates-integration

## Overview

Manage and choose templates, and start one from history.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **001-templates-view**: Templates view (Must)
- **002-choose-template**: Choose the template for an ad (Must)
- **003-use-as-template**: Use as template in History (Must)

## Bolt Type

**Type**: simple-construction-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. plan**: Pending → implementation-plan.md
- [ ] **2. implement**: Pending → source + implementation-walkthrough.md
- [ ] **3. test**: Pending → tests + test-walkthrough.md

## Dependencies

### Requires
- 038-design-rebuild
- 040-small-changes

### Enables
- 042-templates-integration

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
