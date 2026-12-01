import { useCallback } from 'react';
import { useEditorState } from './useEditorState';
import { DEMO_SCENARIOS } from '../simulation/scenarios';

export function useSimulation() {
  const { state, dispatch, scheduler } = useEditorState();

  const startSimulation = useCallback(() => {
    scheduler.start();
    dispatch({ type: 'SET_SIMULATION_RUNNING', payload: true });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { type: 'info', message: 'Simulation started — 3 collaborators active' },
    });
  }, [scheduler, dispatch]);

  const stopSimulation = useCallback(() => {
    scheduler.stop();
    dispatch({ type: 'SET_SIMULATION_RUNNING', payload: false });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { type: 'warning', message: 'Simulation stopped' },
    });
  }, [scheduler, dispatch]);

  const pauseSimulation = useCallback(() => {
    scheduler.pause();
    dispatch({ type: 'SET_SIMULATION_PAUSED', payload: true });
  }, [scheduler, dispatch]);

  const resumeSimulation = useCallback(() => {
    scheduler.resume();
    dispatch({ type: 'SET_SIMULATION_PAUSED', payload: false });
  }, [scheduler, dispatch]);

  const setSimulationSpeed = useCallback(
    (speed: number) => {
      scheduler.setSpeed(speed);
      dispatch({ type: 'SET_SIMULATION_SPEED', payload: speed });
    },
    [scheduler, dispatch]
  );

  const runDemoScenario = useCallback(
    (scenarioId: string) => {
      const scenario = DEMO_SCENARIOS.find((s) => s.id === scenarioId);
      if (!scenario) return;

      stopSimulation();

      // Dispatch scenario operations in batch
      scenario.operations.forEach((op) => {
        dispatch({ type: 'APPLY_REMOTE_OPERATION', payload: op });
      });

      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { type: 'success', message: `Ran scenario: ${scenario.name}` },
      });
    },
    [stopSimulation, dispatch]
  );

  return {
    simulation: state.simulation,
    startSimulation,
    stopSimulation,
    pauseSimulation,
    resumeSimulation,
    setSimulationSpeed,
    runDemoScenario,
  };
}
