# SyncForge — Real-Time Collaborative Editor Simulation

> **SyncForge** is a client-side collaborative editor simulation that demonstrates concurrent document editing using a self-implemented operation-based merge strategy. The application simulates multiple collaborators (Anmol, Rahul, Priya), animated remote cursors, deterministic conflict resolution, operation history, version tracking, and replayable editing sessions entirely within the browser.

---

## 🌟 Features

* **Custom Operational Transformation (OT) Engine**: Zero external OT/CRDT libraries used. Hand-coded insertion, deletion, and cross-type transformation algorithms with strict tie-breaking logic.
* **Deterministic Convergence**: Guarantees that all simulated clients receiving concurrent edits converge to identical document states regardless of operation arrival order.
* **Simulated Collaborators & Presence**: Realistic local simulation of collaborators (Anmol, Rahul, Priya) with active presences, cursor movement, and typing/deleting cadences.
* **Animated Remote Carets**: Real-time position tracking and visual overlays showing remote carets and user label tags inside the monospace code editor.
* **Predefined Demo Scenarios**: Built-in scenarios for academic/college presentation (Simultaneous Insertion, Insert & Delete Conflicts, Multi-Location Edits, Overlapping Deletions, 3-User Merges).
* **Operation History & Event Feed**: Append-only log of transformed operations with human-readable descriptions, user colors, and version tracking.
* **Step-by-Step History Replay**: Interactive timeline scrubber and media playback engine (Play, Pause, Step Prev/Next, 0.5x to 4x speeds) that reconstructs past document versions on-the-fly.
* **Local Persistence**: Debounced `localStorage` integration with corruption-safe fallback and full state restoration across browser reloads.
* **Developer-Tool Aesthetics**: Modern dark IDE theme inspired by VS Code Live Share with custom scrollbars, typography hierarchy (Inter + JetBrains Mono), and micro-interactions.

---

## 🛠 Tech Stack

* **Frontend Framework**: React 18
* **Language**: TypeScript (Strict Mode)
* **Build Tool**: Vite
* **Styling**: Tailwind CSS + Custom CSS
* **Icons**: Lucide React
* **State Management**: React `useReducer` + Context API
* **Persistence**: Browser `localStorage`
* **Test Runner**: Vitest

---

## 🚀 Quick Start

### 1. Installation

```bash
npm install
```

### 2. Run Locally in Development Mode

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 3. Run Automated Unit Tests

```bash
npm test
```

### 4. Build for Production

```bash
npm run build
```

---

## 📄 Documentation

* [ARCHITECTURE.md](./ARCHITECTURE.md) — System architecture, layering, component flow, and state machine.
* [COLLABORATION_ALGORITHM.md](./COLLABORATION_ALGORITHM.md) — Operational Transformation math, matrix cases, tie-breaking rules, and convergence proof.
* [TESTING.md](./TESTING.md) — Vitest test suite structure, scenario coverage, and test results.
* [requirements.txt](./requirements.txt) — Runtime and npm package requirements specification.

---

## 🔮 Future Scope

1. **Real WebSocket Server**: Connect local OT engine to a Node.js/Go WebSocket server for true multi-device network editing.
2. **CRDT Comparison Mode**: Toggle between Operational Transformation and Conflict-Free Replicated Data Types (e.g. LWE / Yjs model).
3. **Syntax Highlighting Engine**: Integrate Prism.js / Monaco tokenization for multi-language syntax highlighting.
