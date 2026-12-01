import React from 'react';
import { Collaborator } from '../../types/collaborator';
import { getLineAndColumn } from '../../simulation/cursorSimulator';

interface RemoteCursorOverlayProps {
  collaborators: Collaborator[];
  content: string;
}

export const RemoteCursorOverlay: React.FC<RemoteCursorOverlayProps> = ({ collaborators, content }) => {
  const remoteCollaborators = collaborators.filter((c) => !c.isLocal && c.status === 'online');

  return (
    <div className="pointer-events-none absolute inset-0 font-mono text-sm leading-6 p-4">
      {remoteCollaborators.map((collab) => {
        const { line, column } = getLineAndColumn(content, collab.cursor.position);
        
        // Approximate pixel coordinates for line and column in mono font
        // Line height ~ 24px (1.5rem / leading-6), Char width ~ 8.4px (JetBrains Mono at 14px)
        const topPx = (line - 1) * 24 + 16;
        const leftPx = (column - 1) * 8.4 + 60; // 60px accounts for line number column offset

        return (
          <div
            key={collab.id}
            className="absolute transition-all duration-200 ease-out z-20 flex flex-col items-start"
            style={{
              top: `${topPx}px`,
              left: `${leftPx}px`,
            }}
          >
            {/* Remote Caret Bar */}
            <div
              className="w-0.5 h-5 rounded-full animate-pulse shadow-sm"
              style={{ backgroundColor: collab.color }}
            />
            {/* User Label Flag */}
            <div
              className="mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold text-dark-900 shadow-md flex items-center gap-1 whitespace-nowrap"
              style={{ backgroundColor: collab.color }}
            >
              <span>{collab.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
