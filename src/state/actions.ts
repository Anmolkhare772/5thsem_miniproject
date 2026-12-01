import { Operation } from '../types/operation';
import { DemoFile } from '../types/document';
import { ToastNotification } from '../types';

export type EditorAction =
  | { type: 'ENTER_WORKSPACE'; payload: { displayName: string } }
  | { type: 'OPEN_WORKSPACE_SETUP' }
  | { type: 'APPLY_REMOTE_OPERATION'; payload: Operation }
  | { type: 'APPLY_LOCAL_OPERATION'; payload: Operation }
  | { type: 'UPDATE_CURSOR_POSITION'; payload: { userId: string; position: number } }
  | { type: 'SET_SIMULATION_RUNNING'; payload: boolean }
  | { type: 'SET_SIMULATION_PAUSED'; payload: boolean }
  | { type: 'SET_SIMULATION_SPEED'; payload: number }
  | { type: 'SET_REPLAY_INDEX'; payload: number }
  | { type: 'SET_REPLAY_ACTIVE'; payload: boolean }
  | { type: 'SET_REPLAY_PAUSED'; payload: boolean }
  | { type: 'SET_REPLAY_SPEED'; payload: number }
  | { type: 'SELECT_FILE'; payload: string }
  | { type: 'ADD_FILE'; payload: DemoFile }
  | { type: 'RESET_DEMO' }
  | { type: 'RESTORE_SAVED_STATE'; payload: any }
  | { type: 'ADD_NOTIFICATION'; payload: Omit<ToastNotification, 'id' | 'timestamp'> }
  | { type: 'REMOVE_NOTIFICATION'; payload: string };
