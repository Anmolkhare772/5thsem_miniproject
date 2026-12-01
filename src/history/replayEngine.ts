import { DocumentState } from '../types/document';
import { HistoryEntry } from '../types/history';
import { applyOperation } from '../document/applyOperation';

/**
 * Reconstruct document state at a given history index (0 to history.length - 1).
 * If targetIndex is -1, returns the initial document state (version 0).
 */
export function reconstructDocumentAt(
  initialDocument: DocumentState,
  history: HistoryEntry[],
  targetIndex: number
): DocumentState {
  let doc = { ...initialDocument, version: 0 };

  if (targetIndex < 0 || history.length === 0) {
    return doc;
  }

  const endIdx = Math.min(targetIndex, history.length - 1);

  for (let i = 0; i <= endIdx; i++) {
    const entry = history[i];
    if (entry && !entry.isSkipped) {
      doc = applyOperation(doc, entry.operation);
    }
  }

  return doc;
}
