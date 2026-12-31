---
id: 035-template-core
unit: 002-template-core
intent: 007-cv-templates
type: simple-construction-bolt
status: planned
stories:
  - 003-render-template
  - 004-built-in-template
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts:
  - 034-template-core
enables_bolts:
  - 036-template-editor
  - 039-small-changes
requires_units:
  - 001-template-spike
blocks: true
complexity:
  avg_complexity: 3
  avg_uncertainty: 2
  max_dependencies: 2
  testing_scope: 2
---

# Bolt: 035-template-core

## Overview

One renderer for preview and PDF, and the built-in template.

## Objective

Implement and test the stories below so that every acceptance criterion passes.

## Stories Included

- **003-render-template**: Render a template to preview and PDF (Must)
- **004-built-in-template**: The current design as a built-in template (Must)

## Bolt Type

**Type**: simple-construction-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. plan**: Pending → implementation-plan.md
- [ ] **2. implement**: Pending → source + implementation-walkthrough.md
- [ ] **3. test**: Pending → tests + test-walkthrough.md

## Dependencies

### Requires
- 034-template-core

### Enables
- 036-template-editor
- 039-small-changes

## Success Criteria

- [ ] All stories implemented
- [ ] All acceptance criteria met
- [ ] `pnpm test` and `pnpm test:e2e` green
- [ ] Code reviewed (user, stage checkpoints)
