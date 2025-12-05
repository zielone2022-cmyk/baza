import React, { useState } from 'react';
import { AppTileConfig, AppType } from '../types';
import { Plus, Mail, StickyNote, Settings, Globe, AtSign } from 'lucide-react';
import AiAssistant from './AiAssistant';

interface DashboardProps {
  onLaunch: (app: AppTileConfig) => void;
}

const INITIAL_APPS: AppTileConfig[] = [
  { id: '1', name: 'Gmail', icon: 'M', type: AppType.EMAIL_CLIENT, provider: 'google', color: 'bg-red-500' },
  { id: '2', name: 'Outlook', icon: 'O', type: AppType.EMAIL_CLIENT, provider: 'outlook', color: 'bg-blue-600' },
  { id: '3', name: 'Notatki', icon: 'N', type: AppType.STICKY_NOTES, color: 'bg-yellow-400' },
];

const Dashboard: React.FC<DashboardProps> = ({ onLaunch }) => {
  const [apps, setApps] = useState<AppTileConfig[]>(INITIAL_APPS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppName, setNewAppName] = useState('');

  const handleAddApp = (type: 'connect' | 'create') => {
    if (!newAppName.trim()) {
        setNewAppName(type === 'connect' ? 'Moja Poczta' : 'Nowe Konto');
    }
    const finalName = newAppName.trim() || (type === 'connect' ? 'Moja Poczta' : 'Nowe Konto');
    
    const newApp: AppTileConfig = {
      id: Date.now().toString(),
      name: finalName,
      icon: type === 'connect' ? 'E' : '@',
      type: AppType.EMAIL_CLIENT,
      provider: 'other',
      color: type === 'connect' ? 'bg-orange-500' : 'bg-emerald-600'
    };
    
    setApps([...apps, newApp]);
    setShowAddModal(false);
    setNewAppName('');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-8 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="z-10 w-full max-w-5xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-12 drop-shadow-lg tracking-tight">
          Cześć! Co chcesz dzisiaj zrobić?
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {apps.map((app) => (
            <button
              key={app.id}
              onClick={() => onLaunch(app)}
              className="group flex flex-col items-center justify-center gap-4 p-6 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/20 hover:border-white/30 hover:scale-105 transition-all duration-300 shadow-xl backdrop-blur-md aspect-square"
            >
              <div className={`w-16 h-16 rounded-2xl ${app.color} flex items-center justify-center text-white text-3xl font-bold shadow-inner group-hover:shadow-lg transition-shadow`}>
                {app.type === AppType.STICKY_NOTES ? <StickyNote size={32} /> : 
                 app.type === AppType.EMAIL_CLIENT ? <Mail size={32} /> : app.icon}
              </div>
              <span className="text-white font-medium text-lg drop-shadow-md">{app.name}</span>
            </button>
          ))}

          {/* Add Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="group flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border-2 border-dashed border-white/20 hover:border-white/50 hover:bg-white/5 transition-all duration-300 aspect-square"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-white/20 transition-colors">
              <Plus size={32} />
            </div>
            <span className="text-white/70 font-medium text-lg group-hover:text-white">Dodaj</span>
          </button>
        </div>
      </div>

      {/* AI Assistant (Fixed Bottom Right) */}
      <AiAssistant />

      {/* Add Modal */}
      {showAddModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl w-full max-w-2xl shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Dodaj nową usługę</h2>
            
            <div className="mb-6">
                <input 
                  autoFocus
                  value={newAppName}
                  onChange={(e) => setNewAppName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none text-center text-lg placeholder:text-slate-500"
                  placeholder="Wpisz nazwę (opcjonalnie)..."
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Option 1: Connect Existing */}
              <button 
                onClick={() => handleAddApp('connect')}
                className="flex flex-col items-center p-6 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-orange-500 rounded-xl transition-all group"
              >
                <div className="w-16 h-16 bg-orange-500/20 text-orange-400 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Globe size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Podłącz skrzynkę</h3>
                <p className="text-slate-400 text-sm text-center">
                  Dodaj istniejące konto e-mail (Gmail, Outlook, Yahoo) do pulpitu.
                </p>
              </button>

              {/* Option 2: Create New */}
              <button 
                onClick={() => handleAddApp('create')}
                className="flex flex-col items-center p-6 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 rounded-xl transition-all group"
              >
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <AtSign size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Utwórz nowy e-mail</h3>
                <p className="text-slate-400 text-sm text-center">
                  Zarejestruj nowe konto pocztowe i dodaj je automatycznie.
                </p>
              </button>
            </div>

            <div className="flex justify-center mt-8">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-6 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                Anuluj
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 text-white/30 text-xs">
        UniComm Hub v1.1
      </div>
    </div>
  );
};

export default Dashboard;