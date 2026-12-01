import { useContext } from 'react';
import { AppContext, AppContextProps } from '../state/AppContext';

export function useEditorState(): AppContextProps {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useEditorState must be used within an AppProvider');
  }
  return context;
}
