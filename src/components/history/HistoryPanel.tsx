import React from 'react';
import { ReplayControls } from './ReplayControls';
import { Timeline } from './Timeline';

export const HistoryPanel: React.FC = () => {
  return (
    <div className="h-16 bg-dark-800 border-t border-dark-600 px-4 flex items-center justify-between shrink-0 select-none">
      <ReplayControls />
      <Timeline />
    </div>
  );
};
