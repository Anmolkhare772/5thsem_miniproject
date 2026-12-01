import React from 'react';
import { HistoryEntry } from '../../types/history';
import { formatRelativeTime } from '../../utils/time';
import { Activity, CornerDownRight } from 'lucide-react';

interface ActivityPanelProps {
  history: HistoryEntry[];
}

export const ActivityPanel: React.FC<ActivityPanelProps> = ({ history }) => {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="h-9 px-3 border-b border-dark-600 flex items-center justify-between text-xs font-semibold text-dark-300 uppercase tracking-wider select-none shrink-0">
        <span className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-blue-400" />
          Live Activity Feed
        </span>
        <span className="text-[10px] font-mono text-dark-500 bg-dark-700 px-1.5 py-0.5 rounded">
          {history.length} Events
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 font-sans">
        {history.length === 0 ? (
          <div className="text-center py-8 text-xs text-dark-500 font-mono">
            No operations recorded yet.
            <br />
            Start typing or run simulation.
          </div>
        ) : (
          history.map((entry) => (
            <div
              key={entry.id}
              className={`p-2.5 rounded-md border text-xs transition-all ${
                entry.isSkipped
                  ? 'bg-amber-500/5 border-amber-500/20 text-amber-300'
                  : 'bg-dark-900/80 border-dark-700 hover:border-dark-600 text-dark-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: entry.userColor }}
                  />
                  <span className="font-semibold text-dark-200">{entry.userName}</span>
                </div>
                <span className="font-mono text-[10px] text-dark-500">
                  {formatRelativeTime(entry.timestamp)}
                </span>
              </div>

              <p className="text-[11px] text-dark-300 font-mono leading-relaxed pl-3 border-l-2 border-dark-700">
                {entry.description}
              </p>

              <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-dark-500 pt-1 border-t border-dark-800">
                <span className="flex items-center gap-1">
                  <CornerDownRight className="w-3 h-3 text-dark-500" />
                  Base v{entry.operation.baseVersion}
                </span>
                <span className="text-blue-400 font-semibold">Result v{entry.version}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
