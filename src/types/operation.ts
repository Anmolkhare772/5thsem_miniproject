export type OperationType = 'insert' | 'delete';

export interface OperationMetadata {
  id: string;          // e.g. "op-4f3a..."
  userId: string;      // e.g. "collab-rahul" or "user-local"
  timestamp: number;   // Epoch ms when operation was generated
  baseVersion: number; // Document version against which this op was constructed
  sequence: number;    // Monotonic counter per client for tertiary tie-breaking
}

export interface InsertOperation extends OperationMetadata {
  type: 'insert';
  position: number;
  text: string;
}

export interface DeleteOperation extends OperationMetadata {
  type: 'delete';
  position: number;
  length: number;
}

export type Operation = InsertOperation | DeleteOperation;
