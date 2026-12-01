import { useCallback } from 'react';
import { useEditorState } from './useEditorState';
import { clearStorageData } from '../persistence/storageAdapter';

export function usePersistence() {
  const { dispatch, scheduler } = useEditorState();

  const resetAllState = useCallback(() => {
    scheduler.stop();
    clearStorageData();
    dispatch({ type: 'RESET_DEMO' });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { type: 'info', message: 'Demo reset to initial clean state' },
    });
  }, [scheduler, dispatch]);

  return {
    resetAllState,
  };
}
