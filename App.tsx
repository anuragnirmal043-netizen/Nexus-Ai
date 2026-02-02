
import React, { useState } from 'react';
import { View } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import Writer from './views/Writer';
import Visionary from './views/Visionary';
import Cinematic from './views/Cinematic';
import LiveSession from './views/LiveSession';
import Analytics from './views/Analytics';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);

  const renderView = () => {
    switch (activeView) {
      case View.DASHBOARD: return <Dashboard onViewChange={setActiveView} />;
      case View.WRITER: return <Writer />;
      case View.IMAGE: return <Visionary />;
      case View.VIDEO: return <Cinematic />;
      case View.LIVE: return <LiveSession />;
      case View.ANALYTICS: return <Analytics />;
      default: return <Dashboard onViewChange={setActiveView} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-950 text-gray-100 overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto h-screen p-4 md:p-8">
        <div className="max-w-6xl mx-auto h-full">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
