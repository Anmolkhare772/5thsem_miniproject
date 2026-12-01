export type CollaboratorStatus = 'online' | 'idle' | 'offline';
export type CollaboratorActivity = 'typing' | 'deleting' | 'moving-cursor' | 'idle';

export interface CursorSelection {
  anchor: number; // document position
  head: number;   // document position
}

export interface Cursor {
  position: number;
  selection: CursorSelection | null;
  updatedAt: number; // epoch ms
}

export interface User {
  id: string;
  name: string;
  color: string; // hex color code
  isLocal: boolean;
}

export interface Collaborator extends User {
  status: CollaboratorStatus;
  activity: CollaboratorActivity;
  cursor: Cursor;
  joinedAt: number | null;
  leftAt: number | null;
  lastActionTime: number | null;
}
