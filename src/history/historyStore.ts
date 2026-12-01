import { HistoryEntry } from '../types/history';
import { Operation } from '../types/operation';
import { generateOperationDescription } from './historyDescriptions';

export function createHistoryEntry(
  op: Operation,
  userName: string,
  userColor: string,
  newVersion: number,
  isSkipped = false,
  beforeSnippet?: string,
  afterSnippet?: string
): HistoryEntry {
  return {
    id: op.id,
    operation: op,
    userId: op.userId,
    userName,
    userColor,
    version: newVersion,
    description: isSkipped
      ? `${userName}'s edit was merged (conflict auto-resolved)`
      : generateOperationDescription(op, userName),
    timestamp: op.timestamp,
    isSkipped,
    beforeSnippet,
    afterSnippet,
  };
}
