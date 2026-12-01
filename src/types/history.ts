import { Operation } from './operation';

export interface HistoryEntry {
  id: string;              // usually operation.id
  operation: Operation;
  userId: string;
  userName: string;
  userColor: string;
  version: number;         // resulting document version after this entry
  description: string;     // human readable summary
  timestamp: number;
  isSkipped?: boolean;     // true if conflict resolved to no-op
  beforeSnippet?: string;
  afterSnippet?: string;
}
