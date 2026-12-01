# Test Suite & Verification — SyncForge

## 1. Overview

SyncForge features automated unit testing powered by **Vitest**. The test suite covers:
* Operation transformation pairs (Insert/Insert, Insert/Delete, Delete/Insert, Delete/Delete)
* Deterministic tie-breaking rules
* Multi-client convergence guarantees
* Document state mutation
* History recording & step-by-step version reconstruction
* Simulation scheduler event timers
* LocalStorage adapter error handling and corruption recovery

---

## 2. Test Execution Command

```bash
npm test
```

To run tests in watch mode:

```bash
npm run test:watch
```

---

## 3. Test File Breakdown

| Test File | Description | Total Tests |
|---|---|---|
| `src/collaboration/__tests__/transform.test.ts` | Unit tests for all 4 OT transform pair cases and history re-basing | 10 |
| `src/collaboration/__tests__/convergence.test.ts` | Multi-client concurrent edit convergence tests | 2 |
| `src/document/__tests__/documentEngine.test.ts` | Document state mutation, string slicing, and version incrementing | 3 |
| `src/history/__tests__/replayEngine.test.ts` | Step-by-step history replay and document reconstruction | 2 |
| `src/simulation/__tests__/simulationScheduler.test.ts` | Simulation scheduler lifecycle (start, pause, resume, stop) and timer ticks | 2 |
| `src/persistence/__tests__/storageAdapter.test.ts` | LocalStorage save, load, clear, and corrupted JSON handling | 3 |

---

## 4. Key Verification Highlights

### Deterministic Convergence Test Case

Given initial document `ABC`:
* Client A inserts `X` at position 1.
* Client B inserts `Y` at position 1.
* Scenario 1 applies $A$ then $T(B, A)$.
* Scenario 2 applies $B$ then $T(A, B)$.
* Both clients result in byte-for-byte identical content: `AXBC` (or `AYBC` depending on tie-break winner).
