import { describe, it, expect } from 'vitest';
import { createInsertOperation, createDeleteOperation } from '../operationFactory';
import { transformOperation, transformAgainstHistory } from '../transform';
import { DeleteOperation } from '../../types/operation';

describe('Operational Transformation - Transform Engine', () => {
  describe('Insert vs Insert', () => {
    it('shifts position right when prior insert is before candidate insert', () => {
      const opA = createInsertOperation({ userId: 'user-1', position: 5, text: 'world', baseVersion: 0, sequence: 1 });
      const opB = createInsertOperation({ userId: 'user-2', position: 2, text: 'hello ', baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opA, opB);
      expect(transformed.position).toBe(11); // 5 + 6
    });

    it('does not shift position when prior insert is after candidate insert', () => {
      const opA = createInsertOperation({ userId: 'user-1', position: 2, text: 'A', baseVersion: 0, sequence: 1 });
      const opB = createInsertOperation({ userId: 'user-2', position: 5, text: 'B', baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opA, opB);
      expect(transformed.position).toBe(2);
    });

    it('resolves concurrent inserts at the same position deterministically using tie-break', () => {
      const opA = createInsertOperation({ userId: 'user-a', position: 2, text: 'X', baseVersion: 0, sequence: 1, timestamp: 1000 });
      const opB = createInsertOperation({ userId: 'user-b', position: 2, text: 'Y', baseVersion: 0, sequence: 1, timestamp: 1000 });

      // user-a sorts before user-b lexicographically
      // Transform opA against opB (assuming opB was applied first)
      const opA_after_opB = transformOperation(opA, opB);
      expect(opA_after_opB.position).toBe(2); // opA won tie-break, so position doesn't shift

      // Transform opB against opA (assuming opA was applied first)
      const opB_after_opA = transformOperation(opB, opA);
      expect(opB_after_opA.position).toBe(3); // opA was applied first and opA won tie-break, so opB shifts right by 1
    });
  });

  describe('Insert vs Delete', () => {
    it('shifts insert position left when delete is fully before insert', () => {
      const opInsert = createInsertOperation({ userId: 'user-1', position: 10, text: 'X', baseVersion: 0, sequence: 1 });
      const opDelete = createDeleteOperation({ userId: 'user-2', position: 2, length: 3, baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opInsert, opDelete);
      expect(transformed.position).toBe(7); // 10 - 3
    });

    it('clamps insert position to delete start when insert falls inside deleted range', () => {
      const opInsert = createInsertOperation({ userId: 'user-1', position: 5, text: 'X', baseVersion: 0, sequence: 1 });
      const opDelete = createDeleteOperation({ userId: 'user-2', position: 2, length: 5, baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opInsert, opDelete);
      expect(transformed.position).toBe(2);
    });
  });

  describe('Delete vs Insert', () => {
    it('shifts delete position right when insert is before delete position', () => {
      const opDelete = createDeleteOperation({ userId: 'user-1', position: 5, length: 3, baseVersion: 0, sequence: 1 });
      const opInsert = createInsertOperation({ userId: 'user-2', position: 2, text: 'hello', baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opDelete, opInsert) as DeleteOperation;
      expect(transformed.position).toBe(10); // 5 + 5
      expect(transformed.length).toBe(3);
    });

    it('expands delete length when insert lands inside deleted range', () => {
      const opDelete = createDeleteOperation({ userId: 'user-1', position: 2, length: 5, baseVersion: 0, sequence: 1 });
      const opInsert = createInsertOperation({ userId: 'user-2', position: 4, text: 'abc', baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opDelete, opInsert) as DeleteOperation;
      expect(transformed.position).toBe(2);
      expect(transformed.length).toBe(8); // 5 + 3
    });
  });

  describe('Delete vs Delete', () => {
    it('shifts delete position left when prior delete is before candidate delete', () => {
      const opDelA = createDeleteOperation({ userId: 'user-1', position: 10, length: 2, baseVersion: 0, sequence: 1 });
      const opDelB = createDeleteOperation({ userId: 'user-2', position: 2, length: 4, baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opDelA, opDelB) as DeleteOperation;
      expect(transformed.position).toBe(6); // 10 - 4
      expect(transformed.length).toBe(2);
    });

    it('handles overlapping deletes by shrinking remaining length', () => {
      const opDelA = createDeleteOperation({ userId: 'user-1', position: 3, length: 5, baseVersion: 0, sequence: 1 }); // deletes 3..8
      const opDelB = createDeleteOperation({ userId: 'user-2', position: 5, length: 5, baseVersion: 0, sequence: 1 }); // deletes 5..10

      const transformed = transformOperation(opDelA, opDelB) as DeleteOperation;
      expect(transformed.position).toBe(3);
      expect(transformed.length).toBe(2); // overlap at 5..8 (3 chars) removed, 2 left
    });

    it('turns fully subsumed delete into zero-length no-op', () => {
      const opDelA = createDeleteOperation({ userId: 'user-1', position: 4, length: 2, baseVersion: 0, sequence: 1 });
      const opDelB = createDeleteOperation({ userId: 'user-2', position: 2, length: 8, baseVersion: 0, sequence: 1 });

      const transformed = transformOperation(opDelA, opDelB) as DeleteOperation;
      expect(transformed.length).toBe(0);
    });
  });

  describe('transformAgainstHistory', () => {
    it('sequentially transforms an operation against history slice', () => {
      const history = [
        createInsertOperation({ userId: 'u1', position: 0, text: 'A', baseVersion: 0, sequence: 1, timestamp: 1000 }),
        createInsertOperation({ userId: 'u2', position: 1, text: 'B', baseVersion: 1, sequence: 1, timestamp: 1001 }),
      ];

      const op = createInsertOperation({ userId: 'u3', position: 0, text: 'C', baseVersion: 0, sequence: 1, timestamp: 1002 });

      const transformed = transformAgainstHistory(op, history, 0);
      expect(transformed.position).toBe(2); // shifted past A and B
    });
  });
});
