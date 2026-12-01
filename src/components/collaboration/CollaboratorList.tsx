import React from 'react';
import { Collaborator } from '../../types/collaborator';
import { formatRelativeTime } from '../../utils/time';
import { Users, Edit3, Trash2, MousePointer, Clock } from 'lucide-react';

interface CollaboratorListProps {
  collaborators: Collaborator[];
}

export const CollaboratorList: React.FC<CollaboratorListProps> = ({ collaborators }) => {
  return (
    <div className="p-3 border-b border-dark-600">
      <div className="flex items-center justify-between text-xs font-semibold text-dark-300 uppercase tracking-wider mb-2.5">
        <span className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-blue-400" />
          Collaborators ({collaborators.filter((c) => c.status === 'online').length})
        </span>
      </div>

      <div className="space-y-2">
        {collaborators.map((c) => {
          const activityIcons = {
            typing: <Edit3 className="w-3 h-3 text-blue-400 animate-pulse" />,
            deleting: <Trash2 className="w-3 h-3 text-amber-400 animate-pulse" />,
            'moving-cursor': <MousePointer className="w-3 h-3 text-purple-400" />,
            idle: <Clock className="w-3 h-3 text-dark-500" />,
          };

          return (
            <div
              key={c.id}
              className="p-2 rounded-md bg-dark-900/60 border border-dark-700/80 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] text-dark-900 shadow"
                  style={{ backgroundColor: c.color }}
                >
                  {c.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-medium text-dark-200">
                    <span>{c.name}</span>
                    {c.isLocal && (
                      <span className="text-[9px] bg-blue-500/20 text-blue-400 px-1 py-0.2 rounded font-mono">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-dark-400 flex items-center gap-1">
                    {activityIcons[c.activity]}
                    <span className="capitalize">{c.activity.replace('-', ' ')}</span>
                  </div>
                </div>
              </div>

              <div className="text-right font-mono text-[10px] text-dark-500">
                {c.lastActionTime ? formatRelativeTime(c.lastActionTime) : 'offline'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
