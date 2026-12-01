import { describe, it, expect } from 'vitest';
import { createInitialDocument } from '../documentEngine';
import { applyOperation } from '../applyOperation';
import { createInsertOperation, createDeleteOperation } from '../../collaboration/operationFactory';

describe('Document Engine', () => {
  it('creates initial document state with content and version 0', () => {
    const doc = createInitialDocument('Hello');
    expect(doc.content).toBe('Hello');
    expect(doc.version).toBe(0);
  });

  it('applies insert operation correctly and increments version', () => {
    const doc = createInitialDocument('Hello World');
    const op = createInsertOperation({ userId: 'u1', position: 5, text: ',', baseVersion: 0, sequence: 1 });

    const newDoc = applyOperation(doc, op);
    expect(newDoc.content).toBe('Hello, World');
    expect(newDoc.version).toBe(1);
  });

  it('applies delete operation correctly and increments version', () => {
    const doc = createInitialDocument('Hello, World');
    const op = createDeleteOperation({ userId: 'u1', position: 5, length: 1, baseVersion: 0, sequence: 1 });

    const newDoc = applyOperation(doc, op);
    expect(newDoc.content).toBe('Hello World');
    expect(newDoc.version).toBe(1);
  });
});
