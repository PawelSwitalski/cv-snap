---
id: 036-template-editor
unit: 003-template-editor
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 001-editor-page
  - 002-design-controls
  - 003-text-and-fact-check
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 035-template-core
enables_bolts:
  - 037-design-rebuild
requires_units:
  - 002-template-core
blocks: true
complexity:
  avg_complexity: 3
  avg_uncertainty: 2
  max_dependencies: 2
  testing_scope: 2
---

# Bolt: 036-template-editor

## Overview

The full-tab editor with design controls, text and fact checks.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **001-editor-page**: Editor tab with live preview (Must)
- **002-design-controls**: Edit the design (Must)
- **003-text-and-fact-check**: Edit text, with facts checked (Must)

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
- 037-design-rebuild

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
