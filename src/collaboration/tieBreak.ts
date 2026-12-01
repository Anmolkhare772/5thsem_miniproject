import { Operation } from '../types/operation';

/**
 * Compare two operations deterministically.
 * Returns:
 *  -1 if `a` comes before `b`
 *   1 if `b` comes before `a`
 *   0 if identical
 *
 * Deterministic order:
 * 1. position (ascending)
 * 2. timestamp (ascending)
 * 3. userId (ascending string comparison)
 * 4. id (ascending string comparison)
 */
export function compareOperations(a: Operation, b: Operation): -1 | 0 | 1 {
  if (a.position !== b.position) {
    return a.position < b.position ? -1 : 1;
  }
  if (a.timestamp !== b.timestamp) {
    return a.timestamp < b.timestamp ? -1 : 1;
  }
  if (a.userId !== b.userId) {
    return a.userId < b.userId ? -1 : 1;
  }
  if (a.id !== b.id) {
    return a.id < b.id ? -1 : 1;
  }
  return 0;
}
