
import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToSam } from '../services/gemini';
import { Message } from '../types';

interface ChatSamProps {
  onBack: () => void;
}

const ChatSam: React.FC<ChatSamProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I am Sam. My neural processors are online. How can I assist with your data today?", timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: inputValue, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const response = await sendMessageToSam(inputValue, history);
      const aiMessage: Message = { role: 'model', text: response || "Communication link failure. Please retry.", timestamp: new Date() };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "SYSTEM_ALERT: Uplink lost. Re-synchronizing...", timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessageContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      let content = line.trim();
      if (!content) return <div key={i} className="h-2"></div>;

      // Handle bullets
      const isBullet = content.startsWith('*') || content.startsWith('-') || content.startsWith('•');
      if (isBullet) {
        content = content.replace(/^[\*\-\•]\s*/, '');
      }

      // Clean bolding and extra characters
      content = content.replace(/\*\*/g, ''); // Remove bold asterisks
      content = content.replace(/^#+\s*/, ''); // Remove headers

      return (
        <div key={i} className={`flex items-start gap-2 mb-1 last:mb-0`}>
          {isBullet && <span className="text-cyan-400 font-bold">•</span>}
          <span className={`${isBullet ? 'flex-1' : ''} ${content.startsWith('SAM:') ? 'font-orbitron text-cyan-400' : ''}`}>
            {content}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4 md:p-8">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-3xl bg-cyan-600/10 flex items-center justify-center border border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
            <i className="fa-solid fa-robot text-cyan-400 text-2xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-orbitron font-bold tracking-tighter text-white">SAM_CORE.v4</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
              <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-mono">Neural Stream: Optimized</span>
            </div>
          </div>
        </div>
        <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 hover:text-white transition-all">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 pr-4 mb-6 custom-scrollbar pb-10">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] px-6 py-4 rounded-[32px] ${msg.role === 'user' ? 'bg-[#8B5CF6] text-white rounded-br-none shadow-xl' : 'glass-panel text-gray-200 rounded-bl-none border-l border-white/10'}`}>
              <div className="text-sm leading-relaxed font-medium">
                {renderMessageContent(msg.text)}
              </div>
              <div className="mt-4 text-[7px] opacity-30 text-right font-mono uppercase tracking-[0.3em]">
                {msg.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="glass-panel px-6 py-4 rounded-full flex items-center gap-3">
               <span className="text-[10px] text-cyan-500 font-orbitron animate-pulse">SAM_PROCESSING</span>
               <div className="flex gap-1.5">
                 <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
               </div>
             </div>
          </div>
        )}
      </div>

      <div className="relative group mb-10">
        <form onSubmit={handleSendMessage} className="relative z-10">
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Input data for Sam..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-8 pr-20 focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all text-white text-sm"
          />
          <button 
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-30 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatSam;
