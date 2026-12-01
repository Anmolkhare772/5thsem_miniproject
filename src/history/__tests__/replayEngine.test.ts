import { describe, it, expect } from 'vitest';
import { createInitialDocument } from '../../document/documentEngine';
import { createInsertOperation, createDeleteOperation } from '../../collaboration/operationFactory';
import { createHistoryEntry } from '../historyStore';
import { reconstructDocumentAt } from '../replayEngine';

describe('Replay Engine', () => {
  it('returns initial document when targetIndex is -1', () => {
    const initialDoc = createInitialDocument('Hello');
    const doc = reconstructDocumentAt(initialDoc, [], -1);
    expect(doc.content).toBe('Hello');
    expect(doc.version).toBe(0);
  });

  it('reconstructs step-by-step document versions accurately from history entries', () => {
    const initialDoc = createInitialDocument('ABC'); // version 0

    const op1 = createInsertOperation({ userId: 'u1', position: 3, text: 'D', baseVersion: 0, sequence: 1 });
    const entry1 = createHistoryEntry(op1, 'Anmol', '#60a5fa', 1);

    const op2 = createDeleteOperation({ userId: 'u2', position: 0, length: 1, baseVersion: 1, sequence: 1 });
    const entry2 = createHistoryEntry(op2, 'Rahul', '#f97316', 2);

    const history = [entry1, entry2];

    // Version 1 (after step 0): "ABCD"
    const docVer1 = reconstructDocumentAt(initialDoc, history, 0);
    expect(docVer1.content).toBe('ABCD');
    expect(docVer1.version).toBe(1);

    // Version 2 (after step 1): "BCD"
    const docVer2 = reconstructDocumentAt(initialDoc, history, 1);
    expect(docVer2.content).toBe('BCD');
    expect(docVer2.version).toBe(2);
  });
});
