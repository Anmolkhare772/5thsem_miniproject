import React from 'react';
import { useReplay } from '../../hooks/useReplay';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, FastForward } from 'lucide-react';

export const ReplayControls: React.FC = () => {
  const {
    replay,
    history,
    startReplay,
    stopReplay,
    pauseReplay,
    resumeReplay,
    stepNext,
    stepPrev,
    setReplaySpeed,
  } = useReplay();

  const isAtStart = replay.currentIndex <= -1;
  const isAtEnd = replay.currentIndex >= history.length - 1;

  return (
    <div className="flex items-center gap-3">
      {/* Play / Pause Toggle */}
      {replay.isReplaying && !replay.isPaused ? (
        <button
          onClick={pauseReplay}
          className="p-1.5 rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-colors"
          title="Pause Replay"
        >
          <Pause className="w-4 h-4 fill-current" />
        </button>
      ) : (
        <button
          onClick={() => {
            if (!replay.isReplaying) {
              startReplay();
            } else {
              resumeReplay();
            }
          }}
          disabled={history.length === 0}
          className="p-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 transition-colors shadow shadow-blue-500/20"
          title="Play Replay"
        >
          <Play className="w-4 h-4 fill-current" />
        </button>
      )}

      {/* Step Prev */}
      <button
        onClick={stepPrev}
        disabled={!replay.isReplaying || isAtStart}
        className="p-1.5 rounded-md text-dark-300 hover:text-dark-100 hover:bg-dark-700 disabled:opacity-30 transition-colors"
        title="Step Previous"
      >
        <SkipBack className="w-4 h-4" />
      </button>

      {/* Step Next */}
      <button
        onClick={stepNext}
        disabled={!replay.isReplaying || isAtEnd}
        className="p-1.5 rounded-md text-dark-300 hover:text-dark-100 hover:bg-dark-700 disabled:opacity-30 transition-colors"
        title="Step Next"
      >
        <SkipForward className="w-4 h-4" />
      </button>

      {/* Restart Replay */}
      <button
        onClick={startReplay}
        disabled={history.length === 0}
        className="p-1.5 rounded-md text-dark-400 hover:text-dark-200 hover:bg-dark-700 disabled:opacity-30 transition-colors"
        title="Restart from Version 0"
      >
        <RotateCcw className="w-4 h-4" />
      </button>

      {/* Exit Replay */}
      {replay.isReplaying && (
        <button
          onClick={stopReplay}
          className="px-2 py-1 rounded bg-dark-700 text-dark-300 hover:text-white text-xs font-mono transition-colors"
        >
          Exit Replay
        </button>
      )}

      {/* Speed Selector */}
      <div className="flex items-center gap-1 bg-dark-900 px-2 py-1 rounded border border-dark-700 font-mono text-xs text-dark-400">
        <FastForward className="w-3 h-3 text-blue-400" />
        {[0.5, 1, 2, 4].map((spd) => (
          <button
            key={spd}
            onClick={() => setReplaySpeed(spd)}
            className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
              replay.speed === spd
                ? 'bg-blue-600 text-white'
                : 'hover:text-dark-200'
            }`}
          >
            {spd}x
          </button>
        ))}
      </div>
    </div>
  );
};
