import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { LandingPage } from './components/LandingPage';

type ViewState = 'landing' | 'dashboard';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [autoStart, setAutoStart] = useState(false);

  const handleStart = () => {
    setAutoStart(true);
    setView('dashboard');
  };

  const handleBack = () => {
    setAutoStart(false);
    setView('landing');
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-amber-100">
      {view === 'landing' ? (
        <LandingPage onStart={handleStart} />
      ) : (
        <Dashboard onBack={handleBack} autoGenerate={autoStart} />
      )}
    </div>
  );
}