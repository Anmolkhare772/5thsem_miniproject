import React, { createContext, useReducer, useEffect, useRef } from 'react';
import { EditorState } from '../types';
import { EditorAction } from './actions';
import { editorReducer } from './editorReducer';
import { createInitialState } from './initialState';
import { SimulationScheduler } from '../simulation/simulationScheduler';
import { loadStateFromStorage, saveStateToStorage } from '../persistence/storageAdapter';

export interface AppContextProps {
  state: EditorState;
  dispatch: React.Dispatch<EditorAction>;
  scheduler: SimulationScheduler;
}

export const AppContext = createContext<AppContextProps | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(editorReducer, undefined, () => {
    const saved = loadStateFromStorage();
    if (saved) {
      const initial = createInitialState();
      return {
        ...initial,
        document: saved.document,
        operations: saved.operations,
        history: saved.history,
        activeFileId: saved.activeFileId,
        replay: {
          ...initial.replay,
          totalEntries: saved.history.length,
          currentIndex: saved.history.length - 1,
        },
      };
    }
    return createInitialState();
  });

  const schedulerRef = useRef<SimulationScheduler>(new SimulationScheduler());

  // Update simulation scheduler document state on changes
  useEffect(() => {
    schedulerRef.current.updateDocState(state.document.content, state.document.version);
  }, [state.document.content, state.document.version]);

  // Subscribe to simulation scheduler events
  useEffect(() => {
    const scheduler = schedulerRef.current;

    scheduler.onOperation((op) => {
      dispatch({ type: 'APPLY_REMOTE_OPERATION', payload: op });
    });

    scheduler.onCursorMove((userId, position) => {
      dispatch({ type: 'UPDATE_CURSOR_POSITION', payload: { userId, position } });
    });
  }, []);

  // Save state changes to localStorage debounced
  useEffect(() => {
    const timer = setTimeout(() => {
      saveStateToStorage({
        document: state.document,
        operations: state.operations,
        history: state.history,
        activeFileId: state.activeFileId,
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [state.document, state.operations, state.history, state.activeFileId]);

  return (
    <AppContext.Provider value={{ state, dispatch, scheduler: schedulerRef.current }}>
      {children}
    </AppContext.Provider>
  );
};
