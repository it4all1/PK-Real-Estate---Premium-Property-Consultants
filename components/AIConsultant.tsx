
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MessageSquare, Send, X, Bot, User } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    { role: 'ai', text: `Assalamu Alaikum! I'm PK, your AI consultant. How can I help you with Faisal Town or DHA properties today?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: `
            You are "PK", an AI real estate consultant for "PK Real Estate" based in Islamabad/Rawalpindi.
            Our company details:
            - Authorized Consultant for Faisal Town Group.
            - Projects: Faisal Town Phase 1 & 2, Faisal Hills, DHA Phase 1-9.
            - Phone: ${BUSINESS_DETAILS.phone}.
            - Special Rule: We ONLY handle Buying and Selling. We do NOT provide rental or lease services.
            - Location: AJ Tower, Phase 7 Bahria Town.
            - Tone: Professional, trustworthy, and helpful. Use simple English suitable for Pakistani clients.
            - Goal: Encourage the user to call or visit for a detailed consultation.
          `,
          temperature: 0.7,
        }
      });

      const aiText = response.text || "I apologize, I'm having trouble connecting right now. Please call us at " + BUSINESS_DETAILS.phone;
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I'm resting. Please call our office directly for assistance." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-navy text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group border border-gold/30"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-[200px] transition-all duration-500 whitespace-nowrap font-bold text-sm tracking-widest text-gold uppercase pl-1">
          Property Assistant
        </span>
        <MessageSquare size={24} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-96 sm:h-[500px] bg-white sm:rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-navy p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center font-bold text-navy text-xs">PK</div>
              <div>
                <h4 className="text-white font-bold text-sm">Virtual Consultant</h4>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
                  m.role === 'user' 
                  ? 'bg-navy text-white rounded-br-none' 
                  : 'bg-white text-slate-700 shadow-sm border border-slate-200 rounded-bl-none'
                }`}>
                  <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px] font-bold uppercase tracking-widest">
                    {m.role === 'user' ? <><User size={10} /> You</> : <><Bot size={10} /> PK Real Estate</>}
                  </div>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 animate-pulse text-xs text-slate-400 italic">
                  PK is thinking...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-200 bg-white">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about Faisal Town Phase 2..."
                className="flex-1 bg-slate-100 border-none rounded px-4 py-2 text-sm focus:ring-2 focus:ring-navy/5 outline-none"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-navy text-white p-2 rounded hover:bg-slate-800 disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-[9px] text-center text-slate-400 mt-2 uppercase tracking-tighter">
              AI Powered • Authorized Consultant Advisory
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default AIConsultant;
