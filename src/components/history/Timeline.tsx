import React from 'react';
import { useReplay } from '../../hooks/useReplay';

export const Timeline: React.FC = () => {
  const { history, replay, jumpToStep, startReplay } = useReplay();

  const totalSteps = history.length;
  if (totalSteps === 0) {
    return (
      <div className="flex-1 px-4 text-xs font-mono text-dark-500 flex items-center justify-center">
        Timeline idle. Generate operations to scrub through history.
      </div>
    );
  }

  // Value maps to -1 for initial version 0, up to totalSteps - 1
  const sliderValue = replay.currentIndex;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    if (!replay.isReplaying) {
      startReplay();
    }
    jumpToStep(val);
  };

  const currentEntry = history[replay.currentIndex];

  return (
    <div className="flex-1 flex flex-col justify-center px-4 space-y-1.5 overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono text-dark-300">
        <span className="flex items-center gap-2">
          <span className="font-semibold text-blue-400">
            Version {replay.currentIndex < 0 ? 0 : currentEntry?.version || 0}
          </span>
          <span className="text-dark-500">/ {totalSteps}</span>
        </span>
        <span className="text-dark-400 truncate max-w-md italic">
          {replay.currentIndex < 0
            ? 'Initial Document State'
            : currentEntry?.description || 'Scrubbing...'}
        </span>
      </div>

      {/* Interactive Range Slider Scrubber */}
      <div className="relative flex items-center">
        <input
          type="range"
          min={-1}
          max={totalSteps - 1}
          value={sliderValue}
          onChange={handleSliderChange}
          className="w-full h-1.5 bg-dark-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 focus:outline-none"
        />
      </div>
    </div>
  );
};
