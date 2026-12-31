---
id: 034-template-core
unit: 002-template-core
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 001-template-format
  - 002-template-store
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 033-template-spike
enables_bolts:
  - 035-template-core
requires_units:
  - 001-template-spike
blocks: true
complexity:
  avg_complexity: 2
  avg_uncertainty: 2
  max_dependencies: 1
  testing_scope: 2
---

# Bolt: 034-template-core

## Overview

The shared template format and its storage.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **001-template-format**: Template format (Must)
- **002-template-store**: Store templates and drafts (Must)

## Bolt Type

**Type**: simple-construction-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. plan**: Pending → implementation-plan.md
- [ ] **2. implement**: Pending → source + implementation-walkthrough.md
- [ ] **3. test**: Pending → tests + test-walkthrough.md

## Dependencies

### Requires
- 033-template-spike

### Enables
- 035-template-core

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
