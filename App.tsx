import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import EmailClient from './components/EmailClient';
import StickyNotes from './components/StickyNotes';
import { AppTileConfig, AppType } from './types';

function App() {
  const [activeApp, setActiveApp] = useState<AppTileConfig | null>(null);

  const handleLaunch = (app: AppTileConfig) => {
    setActiveApp(app);
  };

  const handleBackToDashboard = () => {
    setActiveApp(null);
  };

  // Render Logic
  let content;

  if (!activeApp) {
    content = <Dashboard onLaunch={handleLaunch} />;
  } else {
    switch (activeApp.type) {
      case AppType.EMAIL_CLIENT:
        content = (
          <EmailClient 
            providerName={activeApp.name} 
            themeColor={activeApp.color}
            onBack={handleBackToDashboard} 
          />
        );
        break;
      case AppType.STICKY_NOTES:
        content = <StickyNotes onClose={handleBackToDashboard} />;
        break;
      default:
        content = <div className="p-10 text-white">Nieznany typ aplikacji</div>;
    }
  }

  return (
    <div className="h-screen w-screen bg-slate-900 text-white overflow-hidden">
      {content}
    </div>
  );
}

export default App;