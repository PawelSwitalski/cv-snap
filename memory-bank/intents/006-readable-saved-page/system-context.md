---
intent: 006-readable-saved-page
phase: inception
status: draft
updated: 2026-12-31T14:30:48Z
---

# Readable Saved Page - System Context

## System Overview

No new external systems, permissions or host change. The **extension** changes how a saved job-ad page
is cleaned at capture and shown from history.

## Actors

- **User** (Human): opens a saved ad from History and reads it.

## External Systems

- **Job-board pages** (inbound, untrusted): HTML and readable stylesheets, cleaned at capture.
- **Original site** (inbound, on opening the Original view): linked stylesheets and images, as today.

## Context Diagram

```mermaid
C4Context
    title System Context - 006-readable-saved-page

    Person(user, "User", "Opens a saved ad")
    System(ext, "cv-snap extension", "Snapshot, Original view, Reader view (new)")
    System_Ext(board, "Job-board page", "HTML, styles, images")

    Rel(ext, board, "Capture HTML and styles", "Content script")
    Rel(user, ext, "Open saved page")
    Rel(ext, board, "Load linked styles and images", "HTTPS")
```

## Data Flows

### Inbound

- **Page HTML and CSS rules**: cleaned; size capped at 5 MB.

### Outbound

- Nothing new. Reader view makes no requests.

## Data Stored (extension)

- Snapshot HTML: same file, with the corrected policy and script-added styles. Schema stays at version 1.
