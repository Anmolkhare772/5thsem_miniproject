import React, { useRef } from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { useLocalEditCapture } from '../../hooks/useLocalEditCapture';
import { useReplay } from '../../hooks/useReplay';
import { EditorToolbar } from './EditorToolbar';
import { RemoteCursorOverlay } from './RemoteCursorOverlay';

export const Editor: React.FC = () => {
  const { state, dispatch } = useEditorState();
  const { handleTextChange } = useLocalEditCapture();
  const { currentDisplayDoc } = useReplay();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const displayContent = currentDisplayDoc.content;
  const lines = displayContent.split('\n');

  const handleSelectionChange = () => {
    if (!textareaRef.current) return;
    const pos = textareaRef.current.selectionStart;
    dispatch({
      type: 'UPDATE_CURSOR_POSITION',
      payload: { userId: 'user-local', position: pos },
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-dark-900 overflow-hidden relative">
      <EditorToolbar />

      {/* Main Editor Surface */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Line Numbers Column */}
        <div className="w-14 bg-dark-900 border-r border-dark-700/60 py-4 select-none font-mono text-xs text-dark-500 text-right pr-3 flex flex-col shrink-0 space-y-[2px]">
          {lines.map((_, idx) => (
            <div key={idx} className="h-6 leading-6">
              {idx + 1}
            </div>
          ))}
        </div>

        {/* Textarea Code Input Container */}
        <div className="flex-1 relative overflow-auto">
          <textarea
            ref={textareaRef}
            value={displayContent}
            readOnly={state.replay.isReplaying}
            onChange={(e) => handleTextChange(e.target.value)}
            onSelect={handleSelectionChange}
            onKeyUp={handleSelectionChange}
            onClick={handleSelectionChange}
            spellCheck={false}
            className={`w-full h-full bg-transparent text-dark-200 font-mono text-sm leading-6 p-4 outline-none resize-none tab-size-2 ${
              state.replay.isReplaying ? 'cursor-not-allowed opacity-90' : ''
            }`}
            style={{
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            }}
          />

          {/* Remote Cursor Carets Overlay */}
          <RemoteCursorOverlay
            collaborators={state.collaborators}
            content={displayContent}
          />
        </div>
      </div>
    </div>
  );
};
