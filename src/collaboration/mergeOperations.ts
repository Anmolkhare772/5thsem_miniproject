import { Operation } from '../types/operation';
import { DocumentState } from '../types/document';
import { transformAgainstHistory } from './transform';
import { isOperationValid } from './validate';
import { applyOperation } from '../document/applyOperation';

export interface MergeResult {
  doc: DocumentState;
  applied: Operation[];
  skipped: Operation[];
}

/**
 * Merges a batch of candidate operations into the canonical document.
 * Transforms each candidate against all operations applied after its baseVersion.
 */
export function mergeOperations(
  doc: DocumentState,
  appliedOpsInOrder: Operation[],
  candidates: Operation[]
): MergeResult {
  let currentDoc = { ...doc };
  const newlyApplied: Operation[] = [];
  const skipped: Operation[] = [];
  const allOps = [...appliedOpsInOrder];

  for (const candidate of candidates) {
    const transformed = transformAgainstHistory(candidate, allOps, candidate.baseVersion);

    if (isOperationValid(transformed, currentDoc)) {
      currentDoc = applyOperation(currentDoc, transformed);
      newlyApplied.push(transformed);
      allOps.push(transformed);
    } else {
      skipped.push(transformed);
    }
  }

  return {
    doc: currentDoc,
    applied: newlyApplied,
    skipped,
  };
}
