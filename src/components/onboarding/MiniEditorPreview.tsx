import React from 'react';
import { FileCode, Activity } from 'lucide-react';

export const MiniEditorPreview: React.FC = () => {
  return (
    <div className="w-full max-w-sm rounded-xl bg-dark-900 border border-dark-700 overflow-hidden select-none hidden lg:block">
      {/* Header bar */}
      <div className="h-9 px-4 bg-dark-800 border-b border-dark-700 flex items-center justify-between text-xs font-mono text-dark-400">
        <div className="flex items-center gap-2 text-dark-300">
          <FileCode className="w-4 h-4" />
          <span>index.js</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-dark-400">
          <Activity className="w-3 h-3" />
          <span>LIVE</span>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 font-mono text-xs text-dark-300 leading-7 space-y-0.5 relative bg-dark-900">
        <div className="flex items-center gap-4">
          <span className="text-dark-600 w-4 text-right">1</span>
          <span className="text-dark-400">function</span>
          <span className="text-dark-200">greet</span>
          <span className="text-dark-400">(name) &#123;</span>
        </div>

        <div className="flex items-center gap-4 pl-4 relative">
          <span className="text-dark-600 w-4 text-right -ml-4">2</span>
          <span className="text-dark-400">return</span>
          <span className="text-dark-200">`Hello $&#123;name&#125;!`</span>
          <span className="text-dark-400">;</span>

          {/* Rahul's animated caret */}
          <div className="absolute right-12 top-0 flex flex-col items-center">
            <div className="w-[2px] h-4 bg-dark-400 animate-pulse" />
            <span className="text-[10px] font-sans px-1.5 rounded-sm bg-dark-700 border border-dark-600 text-dark-200 font-medium -mt-1 shadow-sm">
              Rahul
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-dark-600 w-4 text-right">3</span>
          <span className="text-dark-400">&#125;</span>
        </div>

        <div className="flex items-center gap-4 relative">
          <span className="text-dark-600 w-4 text-right">4</span>
          <span className="text-dark-500">// Syncing local OT</span>

          {/* Priya's animated caret */}
          <div className="absolute right-8 top-0 flex flex-col items-center">
            <div className="w-[2px] h-4 bg-dark-500 animate-pulse" />
            <span className="text-[10px] font-sans px-1.5 rounded-sm bg-dark-700 border border-dark-600 text-dark-200 font-medium -mt-1 shadow-sm">
              Priya
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
