import React from 'react';
import { Zap, Users, Clock, PlayCircle } from 'lucide-react';

export const FeaturePreview: React.FC = () => {
  const features = [
    {
      icon: <Zap className="w-4 h-4 text-dark-300" />,
      title: 'Concurrent Editing',
      description: 'Multiple simulated collaborators edit the document simultaneously with custom OT transformation.',
    },
    {
      icon: <Users className="w-4 h-4 text-dark-300" />,
      title: 'Remote Collaborators',
      description: 'Live presence indicators, typing states, and animated cursors for Anmol, Rahul, and Priya.',
    },
    {
      icon: <Clock className="w-4 h-4 text-dark-300" />,
      title: 'Edit History',
      description: 'Every insert and delete operation is stashed in an append-only, human-readable activity log.',
    },
    {
      icon: <PlayCircle className="w-4 h-4 text-dark-300" />,
      title: 'Timeline Replay',
      description: 'Step backward or forward through past document states with multi-speed playback.',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl w-full mt-6">
      {features.map((f, idx) => (
        <div
          key={idx}
          className="p-4 rounded-xl border border-transparent hover:border-dark-700 hover:bg-dark-800/50 transition-all duration-200"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-1.5 rounded-md bg-dark-800 border border-dark-700">{f.icon}</div>
            <h4 className="text-sm font-medium text-dark-200">{f.title}</h4>
          </div>
          <p className="text-xs text-dark-400 leading-relaxed">{f.description}</p>
        </div>
      ))}
    </div>
  );
};
