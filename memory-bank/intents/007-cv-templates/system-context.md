---
intent: 007-cv-templates
phase: inception
status: draft
updated: 2026-12-31T14:30:48Z
---

# CV Templates - System Context

## System Overview

No new external systems. The **native host** gets a new job (rebuild a design from a PDF) and a new form
of tailoring (a list of small changes); the **extension** gets templates, an editor in a full tab and
a Templates view. Extension and host are released together.

## Actors

- **User with the helper** (Human): rebuilds, corrects, edits and uses templates.
- **User without the helper** (Human): can edit templates; can't rebuild or tailor.
- **Developer / CI** (System): runs the flow with the fake provider.

## External Systems

- **Claude Code** (both): gets the CV's page appearance and text; returns template data, corrections or changes. Locked down as today.
- **User's file system** (both): CV PDFs, backups, downloads.

## Context Diagram

```mermaid
C4Context
    title System Context - 007-cv-templates

    Person(user, "User", "Owns the CV and its templates")
    System_Boundary(pc, "User's PC") {
        System(ext, "cv-snap extension", "Templates, editor, renderer, changes view")
        System(host, "cv-snap-host", "Rebuild and small-changes jobs (new)")
        System_Ext(claude, "Claude Code", "Locked down, user's plan")
    }

    Rel(user, ext, "Rebuild, correct, edit, generate")
    Rel(ext, host, "CV PDF, template text, requirements", "Native messaging")
    Rel(host, claude, "Page appearance and text", "stream-json")
    Rel(host, ext, "Template data, changes (under 1 MB)", "Native messaging")
```

## Data Flows

### Inbound

- **CV PDF**: checked like an upload (PDF signature, at most 10 MB, selectable text).
- **Template data and changes from Claude**: validated with zod; changes also checked against the template and the profile.
- **Templates in a backup**: validated before anything is written.

### Outbound

- **CV page appearance, including any photo**: to Anthropic through the user's own Claude Code; new, covered by privacy notice version 3.
- **Backup file**: now includes templates.

## Data Stored (extension)

- Templates and drafts (design, text, photo, thumbnail) and the default template: IndexedDB / extension storage.
- History entry: a copy of the design and text used, optional so older entries stay valid.
