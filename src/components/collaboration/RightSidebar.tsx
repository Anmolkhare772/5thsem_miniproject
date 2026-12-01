import React from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { CollaboratorList } from './CollaboratorList';
import { ActivityPanel } from './ActivityPanel';

export const RightSidebar: React.FC = () => {
  const { state } = useEditorState();

  return (
    <aside className="w-72 bg-dark-800 border-l border-dark-600 flex flex-col shrink-0 select-none overflow-hidden">
      <CollaboratorList collaborators={state.collaborators} />
      <ActivityPanel history={state.history} />
    </aside>
  );
};
