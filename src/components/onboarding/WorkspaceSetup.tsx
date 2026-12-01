import React, { useState, useEffect } from 'react';
import { useEditorState } from '../../hooks/useEditorState';
import { loadUserFromStorage } from '../../persistence/storageAdapter';
import { BrandLogo } from './BrandLogo';
import { FeaturePreview } from './FeaturePreview';
import { MiniEditorPreview } from './MiniEditorPreview';
import { ArrowRight, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';

export const WorkspaceSetup: React.FC = () => {
  const { dispatch } = useEditorState();
  const [displayName, setDisplayName] = useState('Anmol');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const saved = loadUserFromStorage();
    if (saved && saved.name) {
      setDisplayName(saved.name);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = displayName.trim();

    if (!trimmed) {
      setErrorMessage('Please enter your display name.');
      return;
    }

    if (trimmed.length > 32) {
      setErrorMessage('Display name must be 32 characters or fewer.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    setTimeout(() => {
      dispatch({ type: 'ENTER_WORKSPACE', payload: { displayName: trimmed } });
    }, 350);
  };

  return (
    <div className="w-screen min-h-screen bg-dark-900 text-dark-200 flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto selection:bg-dark-700 selection:text-dark-100">
      <main className="max-w-5xl w-full flex flex-col items-center gap-10 z-10 my-auto py-12">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 motion-safe:animate-fade-in">
          <BrandLogo size="lg" />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-dark-100">
              SyncForge
            </h1>
            <p className="text-sm text-dark-400 mt-2 max-w-md mx-auto">
              A high-performance, local simulation of real-time collaborative editing using Operational Transformation.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 w-full max-w-4xl">
          
          {/* Main Form Card */}
          <div className="w-full max-w-sm bg-dark-900 border border-dark-700 rounded-xl p-6 shadow-sm flex-shrink-0">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="displayNameInput"
                  className="block text-sm font-medium text-dark-200"
                >
                  Display Name
                </label>
                <input
                  id="displayNameInput"
                  type="text"
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="e.g. John Doe"
                  maxLength={32}
                  disabled={isSubmitting}
                  className={`w-full bg-dark-900 border text-sm rounded-md px-3 py-2 text-dark-100 placeholder:text-dark-500 focus:outline-none transition-colors ${
                    errorMessage
                      ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                      : 'border-dark-600 focus:border-dark-400 focus:ring-1 focus:ring-dark-400'
                  }`}
                />
                {errorMessage && (
                  <p id="name-error" className="text-xs text-rose-500 flex items-center gap-1.5 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errorMessage}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !displayName.trim()}
                className="w-full py-2 px-4 rounded-md bg-dark-100 hover:bg-white text-dark-900 text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Entering...</span>
                  </>
                ) : (
                  <>
                    <span>Enter Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-5 mt-5 border-t border-dark-800 flex items-start gap-2.5 text-left">
              <ShieldCheck className="w-4 h-4 text-dark-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-medium text-dark-300 block">
                  Local Environment
                </span>
                <p className="text-xs text-dark-500 leading-relaxed">
                  All synchronization and collaboration features are simulated directly within your browser. No data leaves your machine.
                </p>
              </div>
            </div>
          </div>

          <MiniEditorPreview />
        </div>

        <FeaturePreview />
      </main>

      <footer className="text-xs text-dark-500 py-6 select-none">
        SyncForge Workspace
      </footer>
    </div>
  );
};
