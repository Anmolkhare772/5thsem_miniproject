# System Architecture — SyncForge

## 1. Layered Architecture Overview

SyncForge is built using a strict layered architecture with clear separation of concerns.

```
┌─────────────────────────────────────────────────────────────┐
│                      UI Layer (React 18)                    │
│   Header, Sidebar, Editor, RemoteCursors, HistoryPanel, Toast│
└──────────────────────────────┬──────────────────────────────┘
                               │ Reads state / Dispatches actions
┌──────────────────────────────▼──────────────────────────────┐
│                    State & Context Layer                    │
│        editorReducer, AppContext, Custom Hooks, Reducer     │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
┌──────────────▼──────────────┐┌──────────────▼──────────────┐
│   Collaboration Engine      ││      Simulation Engine       │
│  OT, Transform, TieBreak    ││  Scheduler, FakeUsers, Bank  │
└──────────────┬──────────────┘└──────────────┬──────────────┘
               │                              │
┌──────────────▼──────────────┐┌──────────────▼──────────────┐
│       Document Engine       ││   History & Replay Engine    │
│  applyOperation, Versioning ││  Append Log, ReconstructDoc  │
└─────────────────────────────┘└─────────────────────────────┘
```

---

## 2. Layering Principles

1. **Engine Decoupling**: The core Operational Transformation engine (`src/collaboration/`) is pure TypeScript with zero React dependencies. It is fully testable in isolation.
2. **Simulation Decoupling**: The simulation scheduler (`src/simulation/`) operates via timer callbacks and event hooks, communicating upward to the state context.
3. **Immutability & Version Alignment**: Each applied operation increments the canonical document version by exactly 1. Operations are stored in an append-only log index-aligned with document versions.
4. **Debounced Persistence**: State slice changes are automatically serialized to `localStorage` with a 500ms debounce buffer.

---

## 3. Data Flow Architecture

```
User Types in Editor -> Text Diffing -> Local Insert/Delete Operation
                                             │
                                             ▼
Simulated Collaborators -> Timer Event -> Remote Operation
                                             │
                                             ▼
                              Transform Against History Slice
                                             │
                                             ▼
                                     Validate Boundaries
                                             │
                                             ▼
                                  Apply to Canonical Doc (v -> v+1)
                                             │
                                             ▼
                               Append History Entry & Update Cursors
```
