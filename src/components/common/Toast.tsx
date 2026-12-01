import React from 'react';
import { ToastNotification } from '../../types';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

interface ToastProps {
  notifications: ToastNotification[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ notifications, onDismiss }) => {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-14 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {notifications.map((n) => {
        const icons = {
          info: <Info className="w-4 h-4 text-blue-400" />,
          success: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
          warning: <AlertTriangle className="w-4 h-4 text-amber-400" />,
          error: <XCircle className="w-4 h-4 text-rose-400" />,
        };

        const bgBorders = {
          info: 'bg-dark-800/95 border-blue-500/30 text-dark-200',
          success: 'bg-dark-800/95 border-emerald-500/30 text-dark-200',
          warning: 'bg-dark-800/95 border-amber-500/30 text-dark-200',
          error: 'bg-dark-800/95 border-rose-500/30 text-dark-200',
        };

        return (
          <div
            key={n.id}
            className={`pointer-events-auto flex items-center justify-between px-3 py-2.5 rounded-lg border shadow-lg text-xs transition-all duration-200 backdrop-blur-md ${bgBorders[n.type]}`}
          >
            <div className="flex items-center gap-2">
              {icons[n.type]}
              <span className="font-medium">{n.message}</span>
            </div>
            <button
              onClick={() => onDismiss(n.id)}
              className="text-dark-400 hover:text-dark-200 p-0.5 rounded transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
