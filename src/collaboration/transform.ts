import { Operation, InsertOperation, DeleteOperation } from '../types/operation';
import { compareOperations } from './tieBreak';

/**
 * Transform operation `opA` against an already applied operation `opB`.
 * Returns a new transformed operation representing `opA'`.
 */
export function transformOperation(opA: Operation, opB: Operation): Operation {
  if (opA.type === 'insert' && opB.type === 'insert') {
    return transformInsertVsInsert(opA, opB);
  }
  if (opA.type === 'insert' && opB.type === 'delete') {
    return transformInsertVsDelete(opA, opB);
  }
  if (opA.type === 'delete' && opB.type === 'insert') {
    return transformDeleteVsInsert(opA, opB);
  }
  if (opA.type === 'delete' && opB.type === 'delete') {
    return transformDeleteVsDelete(opA, opB);
  }
  return { ...opA };
}

function transformInsertVsInsert(opA: InsertOperation, opB: InsertOperation): InsertOperation {
  let newPosition = opA.position;

  if (opB.position < opA.position) {
    newPosition += opB.text.length;
  } else if (opB.position === opA.position) {
    // Deterministic tie-breaker: if opB sorts before opA, opB was applied first and shifts opA
    const cmp = compareOperations(opA, opB);
    if (cmp > 0) {
      newPosition += opB.text.length;
    }
  }

  return {
    ...opA,
    position: newPosition,
  };
}

function transformInsertVsDelete(opA: InsertOperation, opB: DeleteOperation): InsertOperation {
  let newPosition = opA.position;

  if (opB.position + opB.length <= opA.position) {
    // Delete is fully before insert
    newPosition -= opB.length;
  } else if (opB.position < opA.position && opA.position < opB.position + opB.length) {
    // Insert position is inside the deleted range -> clamp to delete start
    newPosition = opB.position;
  }

  return {
    ...opA,
    position: newPosition,
  };
}

function transformDeleteVsInsert(opA: DeleteOperation, opB: InsertOperation): DeleteOperation {
  let newPosition = opA.position;
  let newLength = opA.length;

  if (opB.position <= opA.position) {
    // Insert is before or at the start of deletion
    newPosition += opB.text.length;
  } else if (opB.position > opA.position && opB.position < opA.position + opA.length) {
    // Insert lands strictly inside deletion range -> expand deletion length to encompass new text
    newLength += opB.text.length;
  }

  return {
    ...opA,
    position: newPosition,
    length: newLength,
  };
}

function transformDeleteVsDelete(opA: DeleteOperation, opB: DeleteOperation): DeleteOperation {
  const startA = opA.position;
  const endA = opA.position + opA.length;
  const startB = opB.position;
  const endB = opB.position + opB.length;

  // Case 1: Non-overlapping, opB is fully before opA
  if (endB <= startA) {
    return {
      ...opA,
      position: startA - opB.length,
    };
  }

  // Case 2: Non-overlapping, opB is fully after opA
  if (startB >= endA) {
    return {
      ...opA,
    };
  }

  // Case 3: Overlapping ranges
  const overlapStart = Math.max(startA, startB);
  const overlapEnd = Math.min(endA, endB);
  const overlapLen = Math.max(0, overlapEnd - overlapStart);

  // opA is completely subsumed by opB
  if (startA >= startB && endA <= endB) {
    return {
      ...opA,
      position: startB,
      length: 0, // no-op
    };
  }

  // Compute remaining deletion length after removing overlap
  const newLength = Math.max(0, opA.length - overlapLen);
  const newPosition = startA < startB ? startA : startB;

  return {
    ...opA,
    position: newPosition,
    length: newLength,
  };
}

/**
 * Transform an incoming operation against a history of already applied operations.
 * Starts transforming against operations applied after `fromVersion`.
 */
export function transformAgainstHistory(
  incoming: Operation,
  appliedOpsInOrder: Operation[],
  fromVersion: number
): Operation {
  let transformed = { ...incoming };

  // Filter history operations applied at or after fromVersion
  for (let i = fromVersion; i < appliedOpsInOrder.length; i++) {
    const appliedOp = appliedOpsInOrder[i];
    if (appliedOp) {
      transformed = transformOperation(transformed, appliedOp);
    }
  }

  return transformed;
}
