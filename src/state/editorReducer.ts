import { EditorState } from '../types';
import { EditorAction } from './actions';
import { createInitialState } from './initialState';
import { transformAgainstHistory } from '../collaboration/transform';
import { isOperationValid } from '../collaboration/validate';
import { applyOperation } from '../document/applyOperation';
import { createHistoryEntry } from '../history/historyStore';
import { generateId } from '../utils/id';
import { saveUserToStorage } from '../persistence/storageAdapter';

export function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case 'ENTER_WORKSPACE': {
      const name = action.payload.displayName.trim();
      if (!name) return state;

      saveUserToStorage({ id: 'user-local', name });

      const updatedCollaborators = state.collaborators.map((c) =>
        c.isLocal ? { ...c, name: `${name} (Local)` } : c
      );

      const welcomeNotification = {
        id: generateId('toast'),
        type: 'success' as const,
        message: `Welcome to SyncForge, ${name}! Workspace ready.`,
        timestamp: Date.now(),
      };

      return {
        ...state,
        collaborators: updatedCollaborators,
        hasEnteredWorkspace: true,
        notifications: [welcomeNotification, ...state.notifications],
      };
    }

    case 'OPEN_WORKSPACE_SETUP': {
      return {
        ...state,
        hasEnteredWorkspace: false,
      };
    }

    case 'APPLY_REMOTE_OPERATION':
    case 'APPLY_LOCAL_OPERATION': {
      const candidateOp = action.payload;

      // 1. Transform candidate operation against all ops applied after its baseVersion
      const transformedOp = transformAgainstHistory(
        candidateOp,
        state.operations,
        candidateOp.baseVersion
      );

      // 2. Validate
      const isValid = isOperationValid(transformedOp, state.document);

      if (!isValid) {
        // Record skipped/conflict-resolved entry
        const user = state.collaborators.find((c) => c.id === candidateOp.userId);
        const userName = user ? user.name : candidateOp.userId;
        const userColor = user ? user.color : '#8b949e';

        const skippedEntry = createHistoryEntry(
          transformedOp,
          userName,
          userColor,
          state.document.version,
          true
        );

        return {
          ...state,
          history: [skippedEntry, ...state.history],
          replay: {
            ...state.replay,
            totalEntries: state.history.length + 1,
          },
        };
      }

      // 3. Apply operation to canonical document
      const newDoc = applyOperation(state.document, transformedOp);
      const newOps = [...state.operations, transformedOp];

      // 4. Update collaborator cursor position and activity
      const updatedCollaborators = state.collaborators.map((collab) => {
        if (collab.id === transformedOp.userId) {
          let newCursorPos = collab.cursor.position;
          if (transformedOp.type === 'insert') {
            newCursorPos = transformedOp.position + transformedOp.text.length;
          } else if (transformedOp.type === 'delete') {
            newCursorPos = transformedOp.position;
          }
          return {
            ...collab,
            activity: transformedOp.type === 'insert' ? ('typing' as const) : ('deleting' as const),
            status: 'online' as const,
            cursor: {
              ...collab.cursor,
              position: newCursorPos,
              updatedAt: Date.now(),
            },
            lastActionTime: Date.now(),
          };
        }
        return collab;
      });

      // 5. Append History Entry (newest first for UI log rendering)
      const user = state.collaborators.find((c) => c.id === transformedOp.userId);
      const userName = user ? user.name : transformedOp.userId;
      const userColor = user ? user.color : '#8b949e';

      const newEntry = createHistoryEntry(
        transformedOp,
        userName,
        userColor,
        newDoc.version
      );

      const newHistory = [newEntry, ...state.history];

      return {
        ...state,
        document: newDoc,
        operations: newOps,
        collaborators: updatedCollaborators,
        history: newHistory,
        localSequence: action.type === 'APPLY_LOCAL_OPERATION' ? state.localSequence + 1 : state.localSequence,
        replay: {
          ...state.replay,
          totalEntries: newHistory.length,
          currentIndex: state.replay.isReplaying ? state.replay.currentIndex : newHistory.length - 1,
        },
      };
    }

    case 'UPDATE_CURSOR_POSITION': {
      const { userId, position } = action.payload;
      return {
        ...state,
        collaborators: state.collaborators.map((c) =>
          c.id === userId
            ? {
                ...c,
                cursor: { ...c.cursor, position, updatedAt: Date.now() },
                activity: 'moving-cursor',
                lastActionTime: Date.now(),
              }
            : c
        ),
      };
    }

    case 'SET_SIMULATION_RUNNING': {
      return {
        ...state,
        simulation: {
          ...state.simulation,
          isRunning: action.payload,
          isPaused: false,
        },
      };
    }

    case 'SET_SIMULATION_PAUSED': {
      return {
        ...state,
        simulation: {
          ...state.simulation,
          isPaused: action.payload,
        },
      };
    }

    case 'SET_SIMULATION_SPEED': {
      return {
        ...state,
        simulation: {
          ...state.simulation,
          settings: {
            ...state.simulation.settings,
            speed: action.payload,
          },
        },
      };
    }

    case 'SET_REPLAY_INDEX': {
      return {
        ...state,
        replay: {
          ...state.replay,
          currentIndex: action.payload,
        },
      };
    }

    case 'SET_REPLAY_ACTIVE': {
      return {
        ...state,
        replay: {
          ...state.replay,
          isReplaying: action.payload,
          currentIndex: action.payload ? state.replay.currentIndex : state.history.length - 1,
        },
      };
    }

    case 'SET_REPLAY_PAUSED': {
      return {
        ...state,
        replay: {
          ...state.replay,
          isPaused: action.payload,
        },
      };
    }

    case 'SET_REPLAY_SPEED': {
      return {
        ...state,
        replay: {
          ...state.replay,
          speed: action.payload,
        },
      };
    }

    case 'SELECT_FILE': {
      const targetFile = state.files.find((f) => f.id === action.payload);
      if (!targetFile) return state;
      return {
        ...state,
        activeFileId: action.payload,
        document: {
          content: targetFile.content,
          version: 0,
        },
        operations: [],
        history: [],
        replay: {
          ...state.replay,
          currentIndex: -1,
          totalEntries: 0,
        },
      };
    }

    case 'ADD_FILE': {
      return {
        ...state,
        files: [...state.files, action.payload],
        activeFileId: action.payload.id,
        document: {
          content: action.payload.content,
          version: 0,
        },
        operations: [],
        history: [],
      };
    }

    case 'RESET_DEMO': {
      return createInitialState();
    }

    case 'RESTORE_SAVED_STATE': {
      const payload = action.payload;
      return {
        ...state,
        document: payload.document || state.document,
        operations: payload.operations || state.operations,
        history: payload.history || state.history,
        activeFileId: payload.activeFileId || state.activeFileId,
        replay: {
          ...state.replay,
          totalEntries: (payload.history || []).length,
          currentIndex: (payload.history || []).length - 1,
        },
      };
    }

    case 'ADD_NOTIFICATION': {
      const newNotification = {
        ...action.payload,
        id: generateId('toast'),
        timestamp: Date.now(),
      };
      return {
        ...state,
        notifications: [newNotification, ...state.notifications.slice(0, 4)],
      };
    }

    case 'REMOVE_NOTIFICATION': {
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      };
    }

    default:
      return state;
  }
}
