# Operational Transformation & Merge Algorithm — SyncForge

## 1. Overview

Operational Transformation (OT) is a concurrency control strategy that enables multiple collaborators to edit a shared text document concurrently without locking or network synchronization delays.

In SyncForge, when an operation is generated against document version $V_{base}$, but applied at version $V_{current}$ ($V_{current} > V_{base}$), the operation must be **transformed** against every operation applied between $V_{base}$ and $V_{current}$.

---

## 2. Operation Structure

Every operation is strictly typed as either an `InsertOperation` or `DeleteOperation`:

* **Insert**: $\{ id, userId, type: 'insert', position, text, timestamp, baseVersion, sequence \}$
* **Delete**: $\{ id, userId, type: 'delete', position, length, timestamp, baseVersion, sequence \}$

---

## 3. Deterministic Tie-Breaking Comparator

When two operations occur concurrently at the exact same document position and base version, their relative execution order is resolved using a deterministic multi-key comparator:

1. **Position** (ascending integer)
2. **Timestamp** (ascending epoch ms)
3. **User ID** (lexicographical string comparison)
4. **Operation ID** (lexicographical string comparison)

```ts
export function compareOperations(a: Operation, b: Operation): -1 | 0 | 1 {
  if (a.position !== b.position) return a.position < b.position ? -1 : 1;
  if (a.timestamp !== b.timestamp) return a.timestamp < b.timestamp ? -1 : 1;
  if (a.userId !== b.userId) return a.userId < b.userId ? -1 : 1;
  if (a.id !== b.id) return a.id < b.id ? -1 : 1;
  return 0;
}
```

---

## 4. Transformation Matrix

Let $op_A$ be the incoming candidate operation to transform, and $op_B$ be an already applied operation.

### 4.1 Insert vs Insert ($op_A = \text{Insert}, op_B = \text{Insert}$)

* If $op_B.position < op_A.position$:
  $$op_A.position \leftarrow op_A.position + \text{length}(op_B.text)$$
* If $op_B.position > op_A.position$:
  Position remains unchanged.
* If $op_B.position = op_A.position$:
  * Compare using `compareOperations(opA, opB)`.
  * If $op_B$ sorts first (won tie-break): shift $op_A.position$ right by $\text{length}(op_B.text)$.
  * If $op_A$ sorts first: position remains unchanged.

### 4.2 Insert vs Delete ($op_A = \text{Insert}, op_B = \text{Delete}$)

* If $op_B.position + op_B.length \le op_A.position$ ($op_B$ is fully before $op_A$):
  $$op_A.position \leftarrow op_A.position - op_B.length$$
* If $op_B.position \ge op_A.position$ ($op_B$ is fully after $op_A$):
  Position remains unchanged.
* If $op_A.position$ falls inside the deleted range $[op_B.position, op_B.position + op_B.length)$:
  $$op_A.position \leftarrow op_B.position$$

### 4.3 Delete vs Insert ($op_A = \text{Delete}, op_B = \text{Insert}$)

* If $op_B.position \le op_A.position$:
  $$op_A.position \leftarrow op_A.position + \text{length}(op_B.text)$$
* If $op_B.position \ge op_A.position + op_A.length$:
  Position remains unchanged.
* If $op_B.position$ lands strictly inside deletion range $(op_A.position, op_A.position + op_A.length)$:
  $$op_A.length \leftarrow op_A.length + \text{length}(op_B.text)$$

### 4.4 Delete vs Delete ($op_A = \text{Delete}, op_B = \text{Delete}$)

* Non-overlapping, $op_B$ before $op_A$: $op_A.position \leftarrow op_A.position - op_B.length$.
* Non-overlapping, $op_B$ after $op_A$: No change.
* Overlapping: Calculate overlap range. Shrink $op_A.length$ by overlap. If fully subsumed, $op_A.length \leftarrow 0$ (becomes a no-op).

---

## 5. Convergence Proof Strategy

The convergence property states that for any initial document state $D_0$ and any two concurrent operations $O_1, O_2$:

$$\text{Apply}(\text{Apply}(D_0, O_1), T(O_2, O_1)) \equiv \text{Apply}(\text{Apply}(D_0, O_2), T(O_1, O_2))$$

This mathematical equivalence is verified automatically by our `convergence.test.ts` test suite.
