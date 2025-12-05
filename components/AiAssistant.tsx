import React, { useState } from 'react';
import { Bot, X, Sparkles, Send, Loader2 } from 'lucide-react';
import { analyzeEmails } from '../services/geminiService';
import { SHARED_EMAILS } from '../services/mockData';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [userQuery, setUserQuery] = useState('');

  const handleSummarize = async (period: 'today' | 'week' | 'month') => {
    setLoading(true);
    setConversation(prev => [...prev, { 
      role: 'user', 
      text: period === 'today' ? "Co dziś ważnego?" : period === 'week' ? "Podsumuj tydzień" : "Podsumuj miesiąc" 
    }]);
    
    const result = await analyzeEmails(SHARED_EMAILS, period);
    
    setConversation(prev => [...prev, { role: 'model', text: result }]);
    setLoading(false);
  };

  const handleCustomQuery = async () => {
    if (!userQuery.trim()) return;
    const query = userQuery;
    setUserQuery('');
    setLoading(true);
    
    setConversation(prev => [...prev, { role: 'user', text: query }]);

    // Treat text input as a request to reply or general query about emails
    const result = await analyzeEmails(SHARED_EMAILS, 'reply', query);
    
    setConversation(prev => [...prev, { role: 'model', text: result }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Action Button (Round Tile) */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform z-50 group border-4 border-indigo-400/30"
      >
        <Bot size={32} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
      </button>

      {/* AI Modal Window */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-200">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg h-[600px] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="bg-slate-800 p-4 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Asystent Poczty</h3>
                  <p className="text-slate-400 text-xs">Powered by Gemini</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-2">
                <X size={24} />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50">
              {conversation.length === 0 && (
                <div className="text-center mt-10">
                  <p className="text-slate-300 text-lg mb-6">Cześć! W czym mogę pomóc?</p>
                  <div className="grid gap-3">
                    <button 
                      onClick={() => handleSummarize('today')}
                      className="bg-slate-800 hover:bg-slate-700 text-violet-300 p-3 rounded-xl border border-slate-700 transition-colors text-left"
                    >
                      📅 Co dziś ważnego w skrzynce?
                    </button>
                    <button 
                      onClick={() => handleSummarize('week')}
                      className="bg-slate-800 hover:bg-slate-700 text-blue-300 p-3 rounded-xl border border-slate-700 transition-colors text-left"
                    >
                      📊 Streść e-maile z tego tygodnia
                    </button>
                    <button 
                      onClick={() => handleSummarize('month')}
                      className="bg-slate-800 hover:bg-slate-700 text-emerald-300 p-3 rounded-xl border border-slate-700 transition-colors text-left"
                    >
                      🗓️ Podsumowanie miesiąca
                    </button>
                  </div>
                </div>
              )}

              {conversation.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-4 ${
                    msg.role === 'user' 
                      ? 'bg-violet-600 text-white rounded-br-none' 
                      : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none prose prose-invert prose-sm'
                  }`}>
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                </div>
              ))}
              
              {loading && (
                 <div className="flex justify-start">
                   <div className="bg-slate-800 text-slate-400 rounded-2xl p-4 rounded-bl-none flex gap-2 items-center">
                     <Loader2 className="animate-spin" size={16}/>
                     <span>Analizuję skrzynkę...</span>
                   </div>
                 </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-slate-800 border-t border-slate-700 flex gap-2">
              <input 
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCustomQuery()}
                placeholder="Np. Odpisz Annie że się zgadzam..."
                className="flex-1 bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-3 outline-none focus:border-violet-500 transition-colors"
              />
              <button 
                onClick={handleCustomQuery}
                disabled={loading || !userQuery.trim()}
                className="bg-violet-600 hover:bg-violet-500 text-white p-3 rounded-lg transition-colors disabled:opacity-50"
              >
                <Send size={20} />
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default AiAssistant;