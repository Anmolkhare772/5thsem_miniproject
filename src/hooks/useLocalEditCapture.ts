import { useCallback } from 'react';
import { useEditorState } from './useEditorState';
import { diffText } from '../utils/textDiff';
import { createInsertOperation, createDeleteOperation } from '../collaboration/operationFactory';

export function useLocalEditCapture() {
  const { state, dispatch } = useEditorState();

  const handleTextChange = useCallback(
    (newText: string) => {
      const currentContent = state.document.content;
      if (newText === currentContent) return;

      const diff = diffText(currentContent, newText);

      // Handle delete first if both exist (e.g. text replacement / selected over typing)
      if (diff.deleteOp) {
        const deleteOp = createDeleteOperation({
          userId: 'user-local',
          position: diff.deleteOp.position,
          length: diff.deleteOp.length,
          baseVersion: state.document.version,
          sequence: state.localSequence,
        });
        dispatch({ type: 'APPLY_LOCAL_OPERATION', payload: deleteOp });
      }

      if (diff.insertOp) {
        // Base version increments if delete was applied right before
        const baseVer = diff.deleteOp ? state.document.version + 1 : state.document.version;
        const insertOp = createInsertOperation({
          userId: 'user-local',
          position: diff.insertOp.position,
          text: diff.insertOp.text,
          baseVersion: baseVer,
          sequence: state.localSequence + (diff.deleteOp ? 1 : 0),
        });
        dispatch({ type: 'APPLY_LOCAL_OPERATION', payload: insertOp });
      }
    },
    [state.document.content, state.document.version, state.localSequence, dispatch]
  );

  return {
    handleTextChange,
  };
}
