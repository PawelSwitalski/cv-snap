---
id: 033-template-spike
unit: 001-template-spike
intent: 007-cv-templates
type: spike-bolt
status: planned
stories:
  - 001-rebuild-feasibility
created: '2026-12-31T14:30:48Z'
started: null
completed: null
current_stage: null
stages_completed: []
requires_bolts: []
enables_bolts:
  - 034-template-core
requires_units: []
blocks: false
complexity:
  avg_complexity: 3
  avg_uncertainty: 3
  max_dependencies: 3
  testing_scope: 2
---

# Bolt: 033-template-spike

## Overview

Decide whether and how to rebuild a CV's design. Ends with a user decision.

## Objective

Answer the story's questions with evidence; no production code.

## Stories Included

- **001-rebuild-feasibility**: Can the design be rebuilt well enough? (Must)

## Bolt Type

**Type**: spike-bolt
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/spike-bolt.md`

## Stages

- [ ] **1. explore**: Pending → spike-exploration.md
- [ ] **2. document**: Pending → spike-report.md

## Dependencies

### Requires
- None

### Enables
- 034-template-core

## Success Criteria

- [ ] All questions answered
- [ ] Report approved by the user
