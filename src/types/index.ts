import { DocumentState, DemoFile } from './document';
import { Operation } from './operation';
import { Collaborator } from './collaborator';
import { HistoryEntry } from './history';
import { ReplayState } from './replay';
import { SimulationState } from './simulation';

export * from './operation';
export * from './document';
export * from './collaborator';
export * from './history';
export * from './replay';
export * from './simulation';

export interface ToastNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  timestamp: number;
}

export interface EditorState {
  document: DocumentState;
  operations: Operation[];
  collaborators: Collaborator[];
  history: HistoryEntry[];
  replay: ReplayState;
  simulation: SimulationState;
  files: DemoFile[];
  activeFileId: string;
  localSequence: number;
  notifications: ToastNotification[];
  hasEnteredWorkspace: boolean;
}
