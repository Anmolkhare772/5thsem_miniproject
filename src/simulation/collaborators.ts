import { Collaborator } from '../types/collaborator';

export const INITIAL_COLLABORATORS: Collaborator[] = [
  {
    id: 'user-local',
    name: 'You (Local)',
    color: '#22c55e', // Green
    isLocal: true,
    status: 'online',
    activity: 'idle',
    cursor: { position: 0, selection: null, updatedAt: Date.now() },
    joinedAt: Date.now(),
    leftAt: null,
    lastActionTime: Date.now(),
  },
  {
    id: 'collab-anmol',
    name: 'Anmol',
    color: '#60a5fa', // Blue
    isLocal: false,
    status: 'online',
    activity: 'idle',
    cursor: { position: 15, selection: null, updatedAt: Date.now() },
    joinedAt: Date.now(),
    leftAt: null,
    lastActionTime: Date.now(),
  },
  {
    id: 'collab-rahul',
    name: 'Rahul',
    color: '#f97316', // Orange
    isLocal: false,
    status: 'online',
    activity: 'idle',
    cursor: { position: 32, selection: null, updatedAt: Date.now() },
    joinedAt: Date.now(),
    leftAt: null,
    lastActionTime: Date.now(),
  },
  {
    id: 'collab-priya',
    name: 'Priya',
    color: '#a78bfa', // Violet
    isLocal: false,
    status: 'online',
    activity: 'idle',
    cursor: { position: 48, selection: null, updatedAt: Date.now() },
    joinedAt: Date.now(),
    leftAt: null,
    lastActionTime: Date.now(),
  },
];
