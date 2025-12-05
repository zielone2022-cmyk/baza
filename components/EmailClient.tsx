import React, { useState, useEffect } from 'react';
import { generateEmailDraft } from '../services/geminiService';
import { SHARED_EMAILS } from '../services/mockData';
import { Email } from '../types';
import { 
  Inbox, Send, Trash, Archive, Plus, Search, 
  Menu, ArrowLeft, Wand2, Loader2, X 
} from 'lucide-react';

interface EmailClientProps {
  providerName: string;
  themeColor: string;
  onBack: () => void;
}

const EmailClient: React.FC<EmailClientProps> = ({ providerName, themeColor, onBack }) => {
  const [emails, setEmails] = useState<Email[]>(SHARED_EMAILS);
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true); // For mobile responsiveness

  // Compose State
  const [draftRecipient, setDraftRecipient] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  
  // AI State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAiInput, setShowAiInput] = useState(false);

  const selectedEmail = emails.find(e => e.id === selectedEmailId);

  const handleComposeClose = () => {
    setComposeOpen(false);
    setDraftRecipient('');
    setDraftSubject('');
    setDraftBody('');
    setShowAiInput(false);
  };

  const handleSend = () => {
    alert(`Wysłano wiadomość do: ${draftRecipient}`);
    handleComposeClose();
  };

  const handleAiDraft = async () => {
    if (!aiPrompt) return;
    setIsGenerating(true);
    const draft = await generateEmailDraft(aiPrompt);
    setDraftBody(prev => prev ? prev + '\n\n' + draft : draft);
    setIsGenerating(false);
    setShowAiInput(false);
    setAiPrompt('');
  };

  return (
    <div className="flex h-full w-full bg-white text-slate-800 overflow-hidden relative">
      
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-slate-50 border-r border-slate-200 transition-all duration-300 flex flex-col flex-shrink-0 overflow-hidden`}>
        <div className={`p-4 h-16 flex items-center gap-3 border-b border-slate-200 ${themeColor} bg-opacity-10`}>
           <button onClick={onBack} className="p-1 hover:bg-slate-200 rounded-full">
             <ArrowLeft size={20} />
           </button>
           <h2 className={`font-bold text-lg ${themeColor.replace('bg-', 'text-')}`}>{providerName}</h2>
        </div>
        
        <div className="p-4">
          <button 
            onClick={() => setComposeOpen(true)}
            className={`w-full flex items-center justify-center gap-2 py-3 px-4 ${themeColor} text-white rounded-xl shadow-md hover:shadow-lg hover:opacity-90 transition-all font-medium`}
          >
            <Plus size={20} />
            <span className="whitespace-nowrap">Nowa wiadomość</span>
          </button>
        </div>

        <nav className="flex-1 px-2 space-y-1">
          {['inbox', 'sent', 'trash', 'spam'].map((folder) => (
            <button key={folder} className="w-full flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg text-left capitalize">
              {folder === 'inbox' && <Inbox size={18} />}
              {folder === 'sent' && <Send size={18} />}
              {folder === 'trash' && <Trash size={18} />}
              {folder === 'spam' && <Archive size={18} />}
              <span>
                  {folder === 'inbox' ? 'Odebrane' : 
                   folder === 'sent' ? 'Wysłane' : 
                   folder === 'trash' ? 'Kosz' : 'Spam'}
              </span>
              {folder === 'inbox' && <span className="ml-auto text-xs font-bold bg-slate-200 px-2 py-0.5 rounded-full">3</span>}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Bar */}
        <div className="h-16 border-b border-slate-200 flex items-center px-4 justify-between bg-white z-10">
          <div className="flex items-center gap-3 flex-1">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-100 rounded-md text-slate-500">
              <Menu size={20} />
            </button>
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Szukaj w poczcie..." 
                className="w-full bg-slate-100 border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 ml-4">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 text-white flex items-center justify-center font-bold text-xs">JA</div>
          </div>
        </div>

        {/* Split View: List | Detail */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Email List */}
          <div className={`${selectedEmailId ? 'hidden md:block md:w-80 lg:w-96' : 'w-full'} border-r border-slate-200 overflow-y-auto bg-white`}>
            {emails.map((email) => (
              <div 
                key={email.id}
                onClick={() => setSelectedEmailId(email.id)}
                className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${selectedEmailId === email.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'} ${!email.isRead ? 'font-semibold' : ''}`}
              >
                <div className="flex justify-between mb-1">
                  <span className="truncate text-slate-900">{email.sender}</span>
                  <span className="text-xs text-slate-500 flex-shrink-0">{email.timestamp}</span>
                </div>
                <div className="text-sm text-slate-800 mb-1 truncate">{email.subject}</div>
                <div className="text-xs text-slate-500 line-clamp-2 font-normal">{email.snippet}</div>
              </div>
            ))}
          </div>

          {/* Email Reading Pane */}
          {selectedEmail ? (
            <div className={`flex-1 overflow-y-auto bg-white p-6 ${!selectedEmailId ? 'hidden md:block' : 'block'}`}>
               <button onClick={() => setSelectedEmailId(null)} className="md:hidden mb-4 flex items-center text-slate-500">
                 <ArrowLeft size={16} className="mr-1"/> Wróć
               </button>
               
               <h1 className="text-2xl font-bold text-slate-900 mb-4">{selectedEmail.subject}</h1>
               
               <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                     {selectedEmail.sender[0]}
                   </div>
                   <div>
                     <div className="font-semibold text-slate-900">{selectedEmail.sender}</div>
                     <div className="text-sm text-slate-500">{selectedEmail.senderEmail}</div>
                   </div>
                 </div>
                 <div className="flex gap-2 text-slate-400">
                   <button className="p-2 hover:bg-slate-100 rounded-full" title="Archiwizuj"><Archive size={18}/></button>
                   <button className="p-2 hover:bg-slate-100 rounded-full hover:text-red-500" title="Usuń"><Trash size={18}/></button>
                 </div>
               </div>
               
               <div className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                 {selectedEmail.body}
               </div>
            </div>
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center bg-slate-50 text-slate-400 flex-col gap-4">
              <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center">
                 <Inbox size={48} className="text-slate-400" />
              </div>
              <p>Wybierz wiadomość, aby ją odczytać</p>
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      {composeOpen && (
        <div className="absolute inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-2xl h-full sm:h-auto sm:rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-200">
            {/* Modal Header */}
            <div className={`flex items-center justify-between p-3 ${themeColor} text-white`}>
              <span className="font-medium ml-2">Nowa wiadomość</span>
              <button onClick={handleComposeClose} className="p-1 hover:bg-white/20 rounded-full"><X size={20} /></button>
            </div>
            
            {/* Modal Body */}
            <div className="flex-1 flex flex-col p-4 gap-4 overflow-y-auto">
              <input 
                value={draftRecipient}
                onChange={(e) => setDraftRecipient(e.target.value)}
                placeholder="Do kogo?" 
                className="w-full border-b border-slate-200 py-2 outline-none focus:border-blue-500 transition-colors"
              />
              <input 
                value={draftSubject}
                onChange={(e) => setDraftSubject(e.target.value)}
                placeholder="Temat" 
                className="w-full border-b border-slate-200 py-2 outline-none focus:border-blue-500 transition-colors font-medium"
              />
              
              <div className="relative flex-1 min-h-[200px]">
                <textarea 
                   value={draftBody}
                   onChange={(e) => setDraftBody(e.target.value)}
                   className="w-full h-full resize-none outline-none text-slate-700 leading-relaxed"
                   placeholder="Treść wiadomości..."
                />

                {/* AI Input Overlay */}
                {showAiInput && (
                   <div className="absolute bottom-2 left-0 right-0 bg-white border border-purple-200 shadow-lg rounded-lg p-3 m-2 flex flex-col gap-2 ring-2 ring-purple-100">
                      <div className="flex justify-between items-center text-xs text-purple-600 font-semibold uppercase tracking-wide">
                        <span>Gemini AI Assistant</span>
                        <button onClick={() => setShowAiInput(false)} className="hover:text-purple-800"><X size={14}/></button>
                      </div>
                      <div className="flex gap-2">
                        <input 
                          autoFocus
                          value={aiPrompt}
                          onChange={(e) => setAiPrompt(e.target.value)}
                          placeholder="Opisz o czym ma być e-mail (np. prośba o urlop)..."
                          className="flex-1 bg-purple-50 border border-purple-100 rounded px-3 py-2 text-sm focus:outline-none focus:border-purple-300"
                          onKeyDown={(e) => e.key === 'Enter' && handleAiDraft()}
                        />
                        <button 
                          onClick={handleAiDraft}
                          disabled={isGenerating || !aiPrompt.trim()}
                          className="bg-purple-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2 transition-colors"
                        >
                          {isGenerating ? <Loader2 className="animate-spin" size={16} /> : <Wand2 size={16} />}
                          Generuj
                        </button>
                      </div>
                   </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex gap-2">
                <button 
                  onClick={handleSend}
                  className={`px-6 py-2 ${themeColor} text-white rounded-full font-medium hover:shadow-lg hover:opacity-90 transition-all`}
                >
                  Wyślij
                </button>
                <button className="p-2 text-slate-500 hover:bg-slate-200 rounded-full"><Archive size={20}/></button>
              </div>
              
              <button 
                onClick={() => setShowAiInput(!showAiInput)}
                className="flex items-center gap-2 text-purple-600 hover:bg-purple-50 px-3 py-1.5 rounded-full transition-colors font-medium text-sm"
                title="Napisz z AI"
              >
                <Wand2 size={16} />
                <span>Magiczne Pióro</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default EmailClient;