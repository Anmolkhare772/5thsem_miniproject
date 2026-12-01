import { Operation } from '../types/operation';
import { DocumentState } from '../types/document';

/**
 * Validate whether an operation can be safely applied to the document.
 */
export function isOperationValid(op: Operation, doc: DocumentState): boolean {
  if (!op || op.position < 0) {
    return false;
  }

  if (op.type === 'insert') {
    if (op.text === '' || op.position > doc.content.length) {
      return false;
    }
    return true;
  }

  if (op.type === 'delete') {
    if (op.length <= 0 || op.position >= doc.content.length) {
      return false;
    }
    return true;
  }

  return false;
}
