export interface SimulationSettings {
  speed: number;             // delay multiplier (e.g. 1.0)
  minDelayMs: number;
  maxDelayMs: number;
  enabledCollaboratorIds: string[];
  scenarioId: string | null; // null for freeform, or scenario ID
}

export interface SimulationState {
  isRunning: boolean;
  isPaused: boolean;
  settings: SimulationSettings;
  currentScenarioName: string | null;
}
