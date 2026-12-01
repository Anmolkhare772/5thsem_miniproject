import React from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { useSimulation } from '../../hooks/useSimulation';
import { usePersistence } from '../../hooks/usePersistence';
import { DEMO_SCENARIOS } from '../../simulation/scenarios';
import { Code2, Play, Pause, RotateCcw, Activity, ShieldCheck, User } from 'lucide-react';

export const Header: React.FC = () => {
  const { state, dispatch } = useEditorState();
  const { simulation, startSimulation, stopSimulation, runDemoScenario } = useSimulation();
  const { resetAllState } = usePersistence();

  const activeFile = state.files.find((f) => f.id === state.activeFileId);
  const localUser = state.collaborators.find((c) => c.isLocal);

  return (
    <header className="h-13 bg-dark-800 border-b border-dark-600 px-4 flex items-center justify-between select-none z-30">
      {/* Left: Product Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-dark-900 border border-dark-700 flex items-center justify-center shadow-sm">
          <Code2 className="w-4 h-4 text-dark-200" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-dark-200 tracking-wide">SyncForge</span>
            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Client-Side OT
            </span>
          </div>
          <p className="text-[11px] text-dark-400 font-normal">Real-Time Collaborative Editor Simulation</p>
        </div>
      </div>

      {/* Center: File & Sync Status */}
      <div className="hidden md:flex items-center gap-3 bg-dark-900/80 px-3 py-1 rounded-md border border-dark-700">
        <span className="text-xs font-mono text-dark-300 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          {activeFile?.name || 'document.js'}
        </span>
        <span className="text-dark-500">|</span>
        <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          v{state.document.version} Synced
        </span>
      </div>

      {/* Right: Simulation Controls, Scenario Selector, Avatars, User Profile, Reset */}
      <div className="flex items-center gap-2.5">
        {/* Demo Scenarios Selector */}
        <select
          onChange={(e) => e.target.value && runDemoScenario(e.target.value)}
          defaultValue=""
          className="bg-dark-700 text-dark-200 border border-dark-600 text-xs rounded-md px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="" disabled>
            ⚡ Select Demo Scenario...
          </option>
          {DEMO_SCENARIOS.map((sc) => (
            <option key={sc.id} value={sc.id}>
              {sc.name}
            </option>
          ))}
        </select>

        {/* Start / Stop Simulation Button */}
        {simulation.isRunning ? (
          <button
            onClick={stopSimulation}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 text-xs font-medium transition-all"
          >
            <Pause className="w-3.5 h-3.5" />
            Pause Simulation
          </button>
        ) : (
          <button
            onClick={startSimulation}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-md shadow-blue-600/20 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Start Simulation
          </button>
        )}

        {/* Status Indicator */}
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-md bg-dark-900 border border-dark-700 text-xs font-mono">
          <Activity className={`w-3.5 h-3.5 ${simulation.isRunning ? 'text-emerald-400 animate-pulse' : 'text-dark-500'}`} />
          <span className={simulation.isRunning ? 'text-emerald-400 font-semibold' : 'text-dark-400'}>
            {simulation.isRunning ? 'SIMULATION ACTIVE' : 'SIMULATION IDLE'}
          </span>
        </div>

        {/* Local User Profile Button */}
        <button
          onClick={() => dispatch({ type: 'OPEN_WORKSPACE_SETUP' })}
          title="Edit Display Name / Switch Workspace"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-dark-700 hover:bg-dark-600 border border-dark-600 text-xs text-dark-200 transition-colors font-mono"
        >
          <User className="w-3.5 h-3.5 text-emerald-400" />
          <span className="max-w-[100px] truncate">{localUser?.name.replace(' (Local)', '') || 'You'}</span>
        </button>

        {/* Collaborator Avatars */}
        <div className="flex items-center -space-x-1.5">
          {state.collaborators.map((collab) => (
            <div
              key={collab.id}
              title={`${collab.name} (${collab.status})`}
              className="relative w-7 h-7 rounded-full flex items-center justify-center font-semibold text-[11px] text-dark-900 border-2 border-dark-800 shadow transition-transform hover:scale-110"
              style={{ backgroundColor: collab.color }}
            >
              {collab.name[0]}
              <span
                className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-dark-900 ${
                  collab.status === 'online' ? 'bg-emerald-400' : 'bg-dark-500'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Reset Demo Button */}
        <button
          onClick={resetAllState}
          title="Reset Demo to Initial State"
          className="p-1.5 rounded-md text-dark-400 hover:text-rose-400 hover:bg-dark-700 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
