---
id: 039-small-changes
unit: 005-small-changes
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 001-change-list
  - 002-check-changes
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 035-template-core
enables_bolts:
  - 040-small-changes
requires_units:
  - 002-template-core
blocks: true
complexity:
  avg_complexity: 3
  avg_uncertainty: 2
  max_dependencies: 3
  testing_scope: 2
---

# Bolt: 039-small-changes

## Overview

Tailoring as a checked list of small changes.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **001-change-list**: Ask for changes, not a new CV (Must)
- **002-check-changes**: Check every change by code (Must)

## Bolt Type

**Type**: simple-construction-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. plan**: Pending → implementation-plan.md
- [ ] **2. implement**: Pending → source + implementation-walkthrough.md
- [ ] **3. test**: Pending → tests + test-walkthrough.md

## Dependencies

### Requires
- 035-template-core

### Enables
- 040-small-changes

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
