import { useEffect, useCallback } from 'react';
import { useEditorState } from './useEditorState';
import { reconstructDocumentAt } from '../history/replayEngine';
import { createInitialDocument } from '../document/documentEngine';

export function useReplay() {
  const { state, dispatch } = useEditorState();
  const { history, replay } = state;

  const currentDisplayDoc = useCallback(() => {
    if (!replay.isReplaying) {
      return state.document;
    }
    const initialDoc = createInitialDocument();
    return reconstructDocumentAt(initialDoc, history, replay.currentIndex);
  }, [state.document, history, replay.isReplaying, replay.currentIndex]);

  const startReplay = useCallback(() => {
    dispatch({ type: 'SET_REPLAY_ACTIVE', payload: true });
    dispatch({ type: 'SET_REPLAY_PAUSED', payload: false });
    dispatch({ type: 'SET_REPLAY_INDEX', payload: -1 });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { type: 'info', message: 'Replay timeline started' },
    });
  }, [dispatch]);

  const stopReplay = useCallback(() => {
    dispatch({ type: 'SET_REPLAY_ACTIVE', payload: false });
    dispatch({ type: 'SET_REPLAY_PAUSED', payload: false });
  }, [dispatch]);

  const pauseReplay = useCallback(() => {
    dispatch({ type: 'SET_REPLAY_PAUSED', payload: true });
  }, [dispatch]);

  const resumeReplay = useCallback(() => {
    dispatch({ type: 'SET_REPLAY_PAUSED', payload: false });
  }, [dispatch]);

  const stepNext = useCallback(() => {
    if (replay.currentIndex < history.length - 1) {
      dispatch({ type: 'SET_REPLAY_INDEX', payload: replay.currentIndex + 1 });
    }
  }, [replay.currentIndex, history.length, dispatch]);

  const stepPrev = useCallback(() => {
    if (replay.currentIndex > -1) {
      dispatch({ type: 'SET_REPLAY_INDEX', payload: replay.currentIndex - 1 });
    }
  }, [replay.currentIndex, dispatch]);

  const jumpToStep = useCallback(
    (index: number) => {
      dispatch({ type: 'SET_REPLAY_INDEX', payload: index });
    },
    [dispatch]
  );

  const setReplaySpeed = useCallback(
    (speed: number) => {
      dispatch({ type: 'SET_REPLAY_SPEED', payload: speed });
    },
    [dispatch]
  );

  // Auto playback ticker when replaying and not paused
  useEffect(() => {
    if (!replay.isReplaying || replay.isPaused) return;

    const baseDelay = 1000;
    const intervalMs = Math.max(150, Math.floor(baseDelay / replay.speed));

    const timer = setInterval(() => {
      if (replay.currentIndex < history.length - 1) {
        dispatch({ type: 'SET_REPLAY_INDEX', payload: replay.currentIndex + 1 });
      } else {
        dispatch({ type: 'SET_REPLAY_PAUSED', payload: true });
        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: { type: 'success', message: 'Replay session completed' },
        });
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [replay.isReplaying, replay.isPaused, replay.currentIndex, history.length, replay.speed, dispatch]);

  return {
    replay,
    history,
    currentDisplayDoc: currentDisplayDoc(),
    startReplay,
    stopReplay,
    pauseReplay,
    resumeReplay,
    stepNext,
    stepPrev,
    jumpToStep,
    setReplaySpeed,
  };
}
