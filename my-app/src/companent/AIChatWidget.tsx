import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Brain, User, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../AppContext';

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Салом! Ман ёвари сунъии AII JOB ҳастам. Чӣ гуна метавонам ба шумо кӯмак кунам?', sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { theme, language, askAi } = useApp();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Set greeting based on language
  useEffect(() => {
    if (messages.length === 1) {
      const greeting = language === 'ru' 
        ? 'Привет! Я ИИ-помощник AII JOB. Чем могу помочь?' 
        : language === 'en' 
          ? 'Hello! I am the AII JOB AI assistant. How can I help you?' 
          : 'Салом! Ман ёвари сунъии AII JOB ҳастам. Чӣ гуна метавонам ба шумо кӯмак кунам?';
      setMessages([{ id: 1, text: greeting, sender: 'ai' }]);
    }
  }, [language]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userText = input.trim();
    const userMsg = { id: Date.now(), text: userText, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Connect to the real backend AI endpoint
      const response = await askAi(userText);
      const aiResponse = response?.answer || response?.response || response?.text || response;
      
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: typeof aiResponse === 'string' ? aiResponse : (aiResponse?.message || JSON.stringify(aiResponse)), 
        sender: 'ai' 
      }]);
    } catch (error) {
      console.error("AI Request failed:", error);
      // Fallback message if API fails
      const fallback = language === 'ru' 
        ? 'Извините, у меня возникли трудности с подключением. Попробуйте еще раз!' 
        : language === 'en'
          ? 'Sorry, I am having trouble connecting. Please try again!'
          : 'Бубахшед, дар пайвастшавӣ мушкилӣ пеш омад. Лутфан бори дигар кӯшиш кунед!';
      
      setMessages(prev => [...prev, { id: Date.now() + 1, text: fallback, sender: 'ai' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const primaryBlue = '#0057b7';
  const blueGradient = 'linear-gradient(135deg, #0057b7 0%, #007bff 100%)';

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0, opacity: 0, rotate: 20 }}
            onClick={() => setIsOpen(true)}
            className="relative group flex items-center justify-center w-16 h-16 rounded-full text-white shadow-[0_10px_40px_rgba(0,87,183,0.4)] hover:shadow-[0_15px_50px_rgba(0,87,183,0.6)] transition-all hover:scale-110 active:scale-95"
            style={{ background: blueGradient }}
          >
            {/* Tooltip */}
            <div className="absolute -top-14 right-0 whitespace-nowrap bg-white dark:bg-[#1e293b] text-slate-900 dark:text-white px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 pointer-events-none border border-slate-200 dark:border-white/10">
              {language === 'ru' ? 'Спросите ИИ' : language === 'en' ? 'Ask AI' : 'Аз AI пурсед'}
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white dark:bg-[#1e293b] rotate-45 border-b border-r border-slate-200 dark:border-white/10" />
            </div>
            
            {/* Main Icon with Glow */}
            <div className="relative z-10 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
              <motion.div 
                animate={{ opacity: [0.4, 1, 0.4] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-white blur-lg rounded-full opacity-20"
              />
            </div>
            
            {/* Pulsing ring */}
            <motion.div 
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 border-2 border-blue-400 rounded-full"
            />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-0 right-0 w-[380px] h-[600px] max-h-[85vh] flex flex-col bg-white dark:bg-[#0f172a] rounded-[32px] shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 flex items-center justify-between shadow-md z-10 relative overflow-hidden" style={{ background: blueGradient }}>
              {/* Abstract Background for Header */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                 <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                 <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-300 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
              </div>

              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-inner">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-black text-white text-lg leading-tight tracking-tight">AII Assistant</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                    <span className="text-white/80 text-[10px] font-black uppercase tracking-widest">Active Intelligence</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-all backdrop-blur-sm border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-[#060a16] space-y-6">
              {messages.map((msg) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${
                      msg.sender === 'user' 
                        ? 'bg-white dark:bg-white/10 border-slate-200 dark:border-white/10' 
                        : 'text-white border-transparent'
                    }`}
                    style={msg.sender !== 'user' ? { background: blueGradient } : {}}>
                      {msg.sender === 'user' ? <User className="w-4 h-4 text-slate-500 dark:text-slate-300" /> : <Sparkles className="w-4 h-4" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-[13px] leading-relaxed font-medium shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-[#0057b7] text-white rounded-tr-sm' 
                        : 'bg-white dark:bg-[#1e293b] border border-slate-100 dark:border-white/5 text-slate-700 dark:text-white rounded-tl-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="flex gap-3 max-w-[80%] flex-row">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm" style={{ background: blueGradient }}>
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="p-4 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-100 dark:border-white/5 rounded-tl-sm flex items-center gap-1.5 shadow-sm">
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="w-1.5 h-1.5 bg-[#0057b7] rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-[#0057b7] rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-[#0057b7] rounded-full" />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-5 bg-white dark:bg-[#0f172a] border-t border-slate-100 dark:border-white/10 z-10">
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/5">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={language === 'ru' ? 'Напишите сообщение...' : language === 'en' ? 'Type a message...' : 'Пайём нависед...'}
                  className="flex-1 bg-transparent border-none outline-none px-4 text-sm font-medium text-slate-800 dark:text-white placeholder-slate-400"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-11 h-11 text-white disabled:opacity-50 rounded-xl flex items-center justify-center transition-all shrink-0 shadow-lg shadow-blue-500/20 active:scale-90"
                  style={{ background: blueGradient }}
                >
                  <Send className="w-5 h-5 ml-0.5" />
                </button>
              </div>
              <div className="text-center mt-4 flex justify-center items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#0057b7]" />
                <span className="text-[10px] font-black text-slate-400 dark:text-white/30 uppercase tracking-[0.2em]">AII Assistant Core</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatWidget;
