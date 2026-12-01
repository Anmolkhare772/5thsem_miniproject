import React, { useState } from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { FileCode, FileText, Plus, FolderGit2 } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { state, dispatch } = useEditorState();
  const [newFileName, setNewFileName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleAddFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    const ext = newFileName.includes('.') ? newFileName.split('.').pop() : 'js';
    const lang = ext === 'md' ? 'markdown' : 'javascript';

    dispatch({
      type: 'ADD_FILE',
      payload: {
        id: `file-${Date.now()}`,
        name: newFileName.trim(),
        language: lang,
        content: `// ${newFileName}\n\n`,
      },
    });

    setNewFileName('');
    setIsCreating(false);
  };

  return (
    <aside className="w-56 bg-dark-800 border-r border-dark-600 flex flex-col shrink-0 select-none">
      {/* File Explorer Header */}
      <div className="h-9 px-3 border-b border-dark-600 flex items-center justify-between text-xs font-semibold text-dark-400 uppercase tracking-wider">
        <span className="flex items-center gap-1.5 text-dark-300">
          <FolderGit2 className="w-3.5 h-3.5 text-blue-400" />
          Project Files
        </span>
        <button
          onClick={() => setIsCreating(true)}
          title="Create New File"
          className="p-1 rounded text-dark-400 hover:text-dark-200 hover:bg-dark-700 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* File List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {state.files.map((file) => {
          const isActive = file.id === state.activeFileId;
          const isMd = file.name.endsWith('.md');

          return (
            <button
              key={file.id}
              onClick={() => dispatch({ type: 'SELECT_FILE', payload: file.id })}
              className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-mono flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 font-medium border border-blue-500/20'
                  : 'text-dark-400 hover:text-dark-200 hover:bg-dark-700/60'
              }`}
            >
              {isMd ? (
                <FileText className={`w-3.5 h-3.5 ${isActive ? 'text-blue-400' : 'text-dark-400'}`} />
              ) : (
                <FileCode className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-dark-400'}`} />
              )}
              <span className="truncate">{file.name}</span>
            </button>
          );
        })}

        {/* Inline Add File Input */}
        {isCreating && (
          <form onSubmit={handleAddFile} className="mt-2 px-1">
            <input
              type="text"
              autoFocus
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onBlur={() => !newFileName && setIsCreating(false)}
              placeholder="e.g. helpers.js"
              className="w-full bg-dark-900 border border-blue-500/50 text-dark-200 text-xs font-mono rounded px-2 py-1 focus:outline-none"
            />
          </form>
        )}
      </div>

      {/* OT Engine Info Footer */}
      <div className="p-3 border-t border-dark-600 bg-dark-900/40 text-[11px] text-dark-400 space-y-1">
        <div className="flex items-center justify-between font-mono">
          <span>Engine:</span>
          <span className="text-blue-400 font-semibold">Custom OT</span>
        </div>
        <div className="flex items-center justify-between font-mono">
          <span>Mode:</span>
          <span className="text-emerald-400 font-semibold">Browser-only</span>
        </div>
      </div>
    </aside>
  );
};
