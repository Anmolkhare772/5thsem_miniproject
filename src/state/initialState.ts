import { EditorState } from '../types';
import { createInitialDocument, DEMO_FILES } from '../document/documentEngine';
import { INITIAL_COLLABORATORS } from '../simulation/collaborators';
import { loadUserFromStorage } from '../persistence/storageAdapter';

export const createInitialState = (): EditorState => {
  const savedUser = loadUserFromStorage();

  const collaborators = INITIAL_COLLABORATORS.map((c) =>
    c.isLocal && savedUser ? { ...c, name: `${savedUser.name} (Local)` } : c
  );

  return {
    document: createInitialDocument(),
    operations: [],
    collaborators,
    history: [],
    replay: {
      isReplaying: false,
      isPaused: false,
      currentIndex: -1,
      totalEntries: 0,
      speed: 1.0,
    },
    simulation: {
      isRunning: false,
      isPaused: false,
      settings: {
        speed: 1.0,
        minDelayMs: 400,
        maxDelayMs: 2200,
        enabledCollaboratorIds: ['collab-anmol', 'collab-rahul', 'collab-priya'],
        scenarioId: null,
      },
      currentScenarioName: null,
    },
    files: DEMO_FILES,
    activeFileId: 'file-index',
    localSequence: 0,
    notifications: [],
    hasEnteredWorkspace: false, // User enters via Workspace Setup screen
  };
};
