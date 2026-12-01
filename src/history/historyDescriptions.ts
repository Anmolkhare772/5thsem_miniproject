import { Operation } from '../types/operation';
import { truncate } from '../utils/formatting';

/**
 * Generate human-readable descriptions for history entries.
 */
export function generateOperationDescription(op: Operation, userName: string): string {
  if (op.type === 'insert') {
    const textPreview = truncate(op.text.replace(/\n/g, '↵'), 20);
    return `${userName} inserted "${textPreview}" at position ${op.position}`;
  } else if (op.type === 'delete') {
    return `${userName} deleted ${op.length} character${op.length > 1 ? 's' : ''} at position ${op.position}`;
  }
  return `${userName} performed an edit`;
}
