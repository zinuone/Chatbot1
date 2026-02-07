
import React, { useState, useRef, useEffect } from 'react';
import { gemini } from './services/geminiService';
import { Message, PromptTemplate } from './types';
import { PROMPT_TEMPLATES } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Halo Ridwan! Selamat datang di Google AI Studio. Aku adalah asisten pribadimu. Jangan bingung ya, mari kita belajar bareng cara "ngobrol" dengan AI. Apa yang ingin kamu tanyakan pertama kali?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMessage: Message = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      let fullResponse = '';
      await gemini.generateWithStream(text, (chunk) => {
        fullResponse += chunk;
        setMessages(prev => {
          const last = prev[prev.length - 1];
          if (last && last.role === 'model' && last.text !== '...') {
            const updated = [...prev];
            updated[updated.length - 1] = { role: 'model', text: fullResponse };
            return updated;
          } else {
            return [...prev, { role: 'model', text: fullResponse }];
          }
        });
      });
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Maaf Ridwan, ada kendala koneksi. Coba lagi ya!' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const useTemplate = (template: PromptTemplate) => {
    setInput(template.template);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar: Info & Templates */}
      <aside className="w-full md:w-80 glass p-6 overflow-y-auto border-r border-slate-700 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold gradient-text mb-2">Halo Ridwan! 👋</h1>
          <p className="text-sm text-slate-400">
            AI Studio adalah tempat kamu "mengajar" komputer untuk berpikir. 
            Kunci utamanya adalah <strong>Prompting</strong>.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Coba Template Ini:</h2>
          {PROMPT_TEMPLATES.map(t => (
            <button
              key={t.id}
              onClick={() => useTemplate(t)}
              className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-indigo-600/20 border border-slate-700 hover:border-indigo-500 transition-all text-left"
            >
              <span className="text-2xl">{t.icon}</span>
              <div>
                <div className="font-medium text-slate-200">{t.title}</div>
                <div className="text-xs text-slate-500 line-clamp-2">{t.description}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-auto p-4 rounded-xl bg-indigo-900/20 border border-indigo-500/30">
          <h3 className="text-xs font-bold text-indigo-400 uppercase mb-1">Tips Ridwan:</h3>
          <p className="text-xs text-slate-300 italic">
            "Semakin detail instruksimu, semakin pintar balasannya."
          </p>
        </div>
      </aside>

      {/* Main Content: Chat Interface */}
      <main className="flex-1 flex flex-col h-screen max-h-screen relative overflow-hidden">
        {/* Chat Header */}
        <header className="p-4 border-b border-slate-800 glass flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
              G
            </div>
            <div>
              <div className="font-bold">Gemini Guide</div>
              <div className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Siap membantu Ridwan
              </div>
            </div>
          </div>
        </header>

        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-900/50"
        >
          {messages.map((m, i) => (
            <div 
              key={i} 
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] p-4 rounded-2xl ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-900/20' 
                    : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700'
                }`}
              >
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {m.text}
                </div>
              </div>
            </div>
          ))}
          {isTyping && messages[messages.length-1].role === 'user' && (
            <div className="flex justify-start">
              <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <footer className="p-4 bg-slate-900 border-t border-slate-800">
          <div className="max-w-4xl mx-auto flex gap-3">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ketik pertanyaanmu di sini, Ridwan..."
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-200 placeholder-slate-500 resize-none"
            />
            <button
              onClick={() => handleSend()}
              disabled={isTyping || !input.trim()}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors flex items-center gap-2"
            >
              <span>Kirim</span>
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-500 mt-3">
            Gemini dapat membuat kesalahan. Periksa kembali informasi penting.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
