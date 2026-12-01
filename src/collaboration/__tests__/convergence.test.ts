import { describe, it, expect } from 'vitest';
import { createInitialDocument } from '../../document/documentEngine';
import { applyOperation } from '../../document/applyOperation';
import { createInsertOperation, createDeleteOperation } from '../operationFactory';
import { transformOperation } from '../transform';

describe('Operational Transformation - Deterministic Convergence Guarantee', () => {
  it('guarantees convergence when two clients perform concurrent inserts at the same position', () => {
    const initialDoc = createInitialDocument('ABC'); // version 0

    // Client A generates opA at position 1
    const opA = createInsertOperation({
      userId: 'client-A',
      position: 1,
      text: 'X',
      baseVersion: 0,
      sequence: 1,
      timestamp: 1000,
    });

    // Client B generates opB at position 1
    const opB = createInsertOperation({
      userId: 'client-B',
      position: 1,
      text: 'Y',
      baseVersion: 0,
      sequence: 1,
      timestamp: 1000,
    });

    // Scenario 1: Client A applies opA first, then receives transformed opB
    const docA_1 = applyOperation(initialDoc, opA); // "AXBC", version 1
    const opB_prime = transformOperation(opB, opA); // transform opB against opA
    const docA_2 = applyOperation(docA_1, opB_prime); // version 2

    // Scenario 2: Client B applies opB first, then receives transformed opA
    const docB_1 = applyOperation(initialDoc, opB); // "AYBC", version 1
    const opA_prime = transformOperation(opA, opB); // transform opA against opB
    const docB_2 = applyOperation(docB_1, opA_prime); // version 2

    // Convergence Verification: Both final document contents MUST be byte-for-byte identical!
    expect(docA_2.content).toEqual(docB_2.content);
    expect(docA_2.version).toBe(2);
    expect(docB_2.version).toBe(2);
  });

  it('guarantees convergence for concurrent insert and delete operations', () => {
    const initialDoc = createInitialDocument('HELLO WORLD'); // version 0

    // Client A inserts "MY " at position 6
    const opA = createInsertOperation({
      userId: 'client-A',
      position: 6,
      text: 'MY ',
      baseVersion: 0,
      sequence: 1,
      timestamp: 1000,
    });

    // Client B deletes "WORLD" (length 5) at position 6
    const opB = createDeleteOperation({
      userId: 'client-B',
      position: 6,
      length: 5,
      baseVersion: 0,
      sequence: 1,
      timestamp: 1000,
    });

    // Order 1: A then B
    const doc1_step1 = applyOperation(initialDoc, opA); // "HELLO MY WORLD"
    const opB_prime = transformOperation(opB, opA);
    const doc1_step2 = applyOperation(doc1_step1, opB_prime);

    // Order 2: B then A
    const doc2_step1 = applyOperation(initialDoc, opB); // "HELLO "
    const opA_prime = transformOperation(opA, opB);
    const doc2_step2 = applyOperation(doc2_step1, opA_prime);

    expect(doc1_step2.content).toEqual(doc2_step2.content);
  });
});
