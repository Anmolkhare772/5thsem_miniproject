import React from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Editor } from '../editor/Editor';
import { RightSidebar } from '../collaboration/RightSidebar';
import { HistoryPanel } from '../history/HistoryPanel';
import { StatusBar } from './StatusBar';
import { ToastContainer } from '../common/Toast';
import { WorkspaceSetup } from '../onboarding/WorkspaceSetup';

export const MainLayout: React.FC = () => {
  const { state, dispatch } = useEditorState();

  const handleDismissNotification = (id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  };

  if (!state.hasEnteredWorkspace) {
    return (
      <>
        <ToastContainer
          notifications={state.notifications}
          onDismiss={handleDismissNotification}
        />
        <WorkspaceSetup />
      </>
    );
  }

  return (
    <div className="w-screen h-screen flex flex-col bg-dark-900 overflow-hidden font-sans text-dark-200">
      <ToastContainer
        notifications={state.notifications}
        onDismiss={handleDismissNotification}
      />

      <Header />

      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar />
        <Editor />
        <RightSidebar />
      </div>

      <HistoryPanel />
      <StatusBar />
    </div>
  );
};
