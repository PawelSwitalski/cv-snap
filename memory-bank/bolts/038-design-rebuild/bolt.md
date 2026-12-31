---
id: 038-design-rebuild
unit: 004-design-rebuild
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 004-compare-with-original
  - 005-corrections-in-words
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 037-design-rebuild
enables_bolts:
  - 041-templates-integration
requires_units:
  - 002-template-core
  - 003-template-editor
blocks: true
complexity:
  avg_complexity: 2
  avg_uncertainty: 2
  max_dependencies: 3
  testing_scope: 2
---

# Bolt: 038-design-rebuild

## Overview

Compare with the original and correct by hand or in words.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **004-compare-with-original**: Compare with the original (Must)
- **005-corrections-in-words**: Correct it in words (Must)

## Bolt Type

**Type**: simple-construction-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. plan**: Pending → implementation-plan.md
- [ ] **2. implement**: Pending → source + implementation-walkthrough.md
- [ ] **3. test**: Pending → tests + test-walkthrough.md

## Dependencies

### Requires
- 037-design-rebuild

### Enables
- 041-templates-integration

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
