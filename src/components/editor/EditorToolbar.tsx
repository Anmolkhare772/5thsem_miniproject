import React from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { useReplay } from '../../hooks/useReplay';
import { FileCode, PlayCircle, Eye } from 'lucide-react';

export const EditorToolbar: React.FC = () => {
  const { state } = useEditorState();
  const { startReplay } = useReplay();
  const activeFile = state.files.find((f) => f.id === state.activeFileId);

  return (
    <div className="h-9 bg-dark-800 border-b border-dark-600 px-4 flex items-center justify-between select-none">
      <div className="flex items-center gap-2">
        <FileCode className="w-4 h-4 text-blue-400" />
        <span className="text-xs font-mono text-dark-200 font-medium">{activeFile?.name}</span>
        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-dark-700 text-dark-400">
          {activeFile?.language || 'javascript'}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {state.replay.isReplaying ? (
          <span className="flex items-center gap-1.5 text-xs font-mono text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20 animate-pulse">
            <Eye className="w-3.5 h-3.5" />
            Replaying Step {state.replay.currentIndex + 1} / {state.history.length}
          </span>
        ) : (
          <button
            onClick={startReplay}
            disabled={state.history.length === 0}
            className="flex items-center gap-1 text-xs font-medium text-dark-300 hover:text-blue-400 disabled:opacity-40 disabled:hover:text-dark-300 transition-colors"
          >
            <PlayCircle className="w-3.5 h-3.5" />
            Replay History ({state.history.length})
          </button>
        )}
      </div>
    </div>
  );
};
