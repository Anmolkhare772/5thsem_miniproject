import { Operation } from '../types/operation';
import { DocumentState } from '../types/document';

/**
 * Apply a validated operation to the document, producing a new DocumentState with version incremented by 1.
 */
export function applyOperation(doc: DocumentState, op: Operation): DocumentState {
  let newContent = doc.content;

  if (op.type === 'insert') {
    const pos = Math.max(0, Math.min(doc.content.length, op.position));
    newContent = doc.content.slice(0, pos) + op.text + doc.content.slice(pos);
  } else if (op.type === 'delete') {
    const pos = Math.max(0, Math.min(doc.content.length, op.position));
    const end = Math.max(pos, Math.min(doc.content.length, pos + op.length));
    newContent = doc.content.slice(0, pos) + doc.content.slice(end);
  }

  return {
    content: newContent,
    version: doc.version + 1,
  };
}
