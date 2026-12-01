import React from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { Database, Users, Layers, Activity } from 'lucide-react';

export const StatusBar: React.FC = () => {
  const { state } = useEditorState();
  const activeCollabs = state.collaborators.filter((c) => c.status === 'online').length;

  return (
    <div className="h-6 bg-dark-900 border-t border-dark-700 px-3 flex items-center justify-between text-[11px] font-mono text-dark-400 select-none z-30">
      {/* Left Metadata */}
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <Layers className="w-3 h-3 text-blue-400" />
          Version: <span className="text-dark-200 font-semibold">{state.document.version}</span>
        </span>

        <span className="flex items-center gap-1">
          Ops Applied: <span className="text-dark-200 font-semibold">{state.operations.length}</span>
        </span>

        <span className="flex items-center gap-1">
          <Users className="w-3 h-3 text-emerald-400" />
          Online: <span className="text-dark-200 font-semibold">{activeCollabs}</span>
        </span>
      </div>

      {/* Right Indicators */}
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <Activity className={`w-3 h-3 ${state.simulation.isRunning ? 'text-emerald-400' : 'text-dark-500'}`} />
          <span>{state.simulation.isRunning ? 'SIMULATING' : 'IDLE'}</span>
        </span>

        <span className="flex items-center gap-1 text-emerald-400">
          <Database className="w-3 h-3" />
          localStorage: SAVED
        </span>
      </div>
    </div>
  );
};
