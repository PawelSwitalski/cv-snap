---
id: 001-rebuild-feasibility
unit: 001-template-spike
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 033-template-spike
implemented: false
---

# Story: 001-rebuild-feasibility

## User Story

**As a** developer
**I want** to test page input, fidelity, format and renderer on real CVs
**So that** we commit to a method that works

## Acceptance Criteria

- [ ] **Given** Claude Code in cv-snap's locked-down mode, **When** a CV's pages are passed as PDF or images, **Then** the report says which way works, with no tools enabled
- [ ] **Given** the 17 sample CVs with selectable text, **When** each is rebuilt with a prototype, **Then** the report has original and result side by side, text coverage, columns and section order
- [ ] **Given** candidate formats and renderers, **When** compared, **Then** one is recommended for free editing, preview equal to the PDF, selectable text and Polish letters
- [ ] **Given** the runs, **When** measured, **Then** the report gives time and usage per rebuild and proposes targets
- [ ] **Given** the results, **When** shown to the user, **Then** the user approves the visual quality target or changes the method

## Technical Notes

- Baseline: `@react-pdf/renderer` driven by template data; compare with HTML/CSS printed to PDF, including any new permission it needs
- Prototype code and outputs stay outside production code; samples with personal data are not committed
- Read the Claude Code documentation for image and PDF input before testing

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Page input doesn't work locked down | Stop; the CV method goes back to the user |
| Some layouts fail | Listed as unsupported, with what the user sees |
