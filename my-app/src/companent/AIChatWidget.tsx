import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Brain, User, Sparkles } from 'lucide-react';
import { useApp } from '../AppContext';

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Салом! Ман ёвари сунъии AII JOB ҳастам. Чӣ гуна метавонам ба шумо кӯмак кунам?', sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { theme, language } = useApp();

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

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = '';
      const lowerInput = input.toLowerCase();

      // Auto-detect language based on input text
      let chatLang = language; // Default to UI language
      
      const tjWords = /(салом|рахмат|раҳмат|хуб|чи хел|кисти|бот|навишт|паём|чиба|фахмон|фаҳмон|лимит|дора|дорад|метонам|хамира|инами|хушру|савол|чавоб|ҷавоб|точики|тоҷикӣ|метум|мета|кор|дар бораи)/;
      const ruWords = /(привет|работа|спасибо|почему|зачем|где|когда|как|что|кто)/;

      if (/[ғӣқӯҳҷҒӢҚӮҲҶ]/.test(input) || tjWords.test(lowerInput)) {
        chatLang = 'tj';
      } else if (/[ыэщъьЫЭЩЪЬ]/.test(input) || ruWords.test(lowerInput)) {
        chatLang = 'ru';
      } else if (/[а-яА-Я]/.test(input)) {
        chatLang = 'ru'; // Default to Russian for standard Cyrillic
      } else if (/[a-zA-Z]/.test(input)) {
        chatLang = 'en'; // Default to English for Latin alphabet
      }

      // 1. Greetings
      if (lowerInput.match(/салом|привет|hello|hi|добрый|здравствуйте|ассалом|алекм/i)) {
        aiResponse = chatLang === 'ru' ? 'Здравствуйте! Я готов помочь вам с любым вопросом по платформе AII JOB.' : chatLang === 'en' ? 'Hello! I am ready to help you with any questions about the AII JOB platform.' : 'Салом! Ман омодаам ба ҳама гуна саволҳои шумо дар бораи платформаи AII JOB ҷавоб диҳам.';
      } 
      // 2. Jobs / Vacancies
      else if (lowerInput.match(/кор|работа|job|ваканси|vacancy|ёфтан|найти|find/i)) {
        aiResponse = chatLang === 'ru' ? 'На AII JOB вы найдете тысячи вакансий! Перейдите в раздел "Jobs", чтобы отфильтровать их по зарплате, локации и навыкам. Вы также можете подать заявку в один клик (Quick Apply).' : chatLang === 'en' ? 'On AII JOB you will find thousands of vacancies! Go to the "Jobs" section to filter them by salary, location, and skills. You can also apply with one click (Quick Apply).' : 'Дар AII JOB шумо ҳазорҳо ҷойҳои кориро пайдо мекунед! Ба бахши "Jobs" гузаред, то онҳоро аз рӯи маош, макон ва маҳорат ҷудо кунед. Шумо инчунин метавонед бо як клик дархост фиристед (Quick Apply).';
      }
      // 3. Profile / Resume
      else if (lowerInput.match(/профил|профиль|profile|резюме|resume|cv|сиви/i)) {
        aiResponse = chatLang === 'ru' ? 'Ваш профиль — это ваша визитная карточка. Обязательно добавьте свое фото, опыт работы и навыки. Чем детальнее профиль, тем выше шансы, что вас заметят топовые компании.' : chatLang === 'en' ? 'Your profile is your business card. Be sure to add your photo, work experience, and skills. The more detailed the profile, the higher the chances that top companies will notice you.' : 'Профили шумо визиткаи шумост. Ҳатман акси худ, таҷрибаи корӣ ва маҳоратҳоятонро илова кунед. Чӣ қадаре ки профил муфассал бошад, ҳамон қадар имконияти ҷалби ширкатҳои беҳтарин зиёд мешавад.';
      }
      // 4. Network / Connections
      else if (lowerInput.match(/алоқа|шабака|связь|сеть|connection|network|connect|пайваст/i)) {
         aiResponse = chatLang === 'ru' ? 'В разделе Connections вы можете находить других профессионалов, добавлять их в свою сеть и обмениваться опытом. Расширяйте свои связи для успешной карьеры!' : chatLang === 'en' ? 'In the Connections section, you can find other professionals, add them to your network, and share experiences. Expand your connections for a successful career!' : 'Дар бахши Connections шумо метавонед мутахассисони дигарро пайдо кунед, онҳоро ба шабакаи худ илова кунед ва таҷриба мубодила кунед. Алоқаҳои худро барои касби муваффақ васеъ кунед!';
      }
      // 5. Messages / Chat
      else if (lowerInput.match(/паём|чат|сообщени|message|chat|навишт/i)) {
         aiResponse = chatLang === 'ru' ? 'Наша система сообщений (Messages) позволяет вам напрямую общаться с рекрутерами, коллегами и друзьями на платформе. Все ваши диалоги защищены.' : chatLang === 'en' ? 'Our Messages system allows you to communicate directly with recruiters, colleagues, and friends on the platform. All your dialogues are secure.' : 'Системаи паёмнависии мо (Messages) ба шумо имкон медиҳад, ки бо корфармоён, ҳамкорон ва дӯстон дар платформа бевосита муошират кунед. Ҳамаи гуфтугӯҳои шумо бехатаранд.';
      }
      // 6. Posts / Feed / Home
      else if (lowerInput.match(/пост|post|нашр|like|лайк|статус|feed|лента/i)) {
         aiResponse = chatLang === 'ru' ? 'На главной странице (Home) вы можете публиковать посты, делиться новостями, ставить лайки и оставлять комментарии. Это отличный способ заявить о себе!' : chatLang === 'en' ? 'On the Home page, you can publish posts, share news, like, and leave comments. This is a great way to make yourself known!' : 'Дар саҳифаи асосӣ (Home) шумо метавонед постҳо нашр кунед, хабарҳоро мубодила кунед, лайк монед ва шарҳ нависед. Ин роҳи беҳтарини муаррифии худатон аст!';
      }
      // 7. Companies / Organizations
      else if (lowerInput.match(/ширкат|компани|company|организаци|organization/i)) {
         aiResponse = chatLang === 'ru' ? 'У нас зарегистрированы ведущие технологические компании мира, включая Google, Microsoft, Meta и многие другие. Вы можете подписаться на них, чтобы следить за новыми вакансиями.' : chatLang === 'en' ? 'We have the world\'s leading tech companies registered, including Google, Microsoft, Meta, and many others. You can follow them to track new job openings.' : 'Дар платформаи мо ширкатҳои пешрафтаи технологии ҷаҳон, аз ҷумла Google, Microsoft, Meta ва бисёр дигарон сабти ном шудаанд. Шумо метавонед ба онҳо обуна шавед, то ҷойҳои кории навро пайгирӣ кунед.';
      }
      // 8. Notifications
      else if (lowerInput.match(/уведомлени|notification|огоҳи/i)) {
         aiResponse = chatLang === 'ru' ? 'В разделе Notifications вы будете получать уведомления о новых сообщениях, просмотрах вашего профиля и обновлениях по вашим заявкам на работу.' : chatLang === 'en' ? 'In the Notifications section, you will receive alerts about new messages, profile views, and updates on your job applications.' : 'Дар бахши Notifications шумо дар бораи паёмҳои нав, тамошои профили шумо ва навсозиҳои дархостҳои кории худ огоҳинома мегиред.';
      }
      // 9. Premium / Paid
      else if (lowerInput.match(/пул|премиум|premium|price|нарх|платн/i)) {
         aiResponse = chatLang === 'ru' ? 'AII JOB предоставляет базовые функции бесплатно! Но у нас также есть Premium-подписка, которая покажет, кто смотрел ваш профиль, и выделит ваше резюме для HR.' : chatLang === 'en' ? 'AII JOB provides basic features for free! But we also have a Premium subscription that will show who viewed your profile and highlight your resume for HR.' : 'AII JOB вазифаҳои асосиро ройгон пешниҳод мекунад! Аммо мо инчунин обунаи Premium дорем, ки нишон медиҳад кӣ профили шуморо тамошо кардааст ва резюмеи шуморо барои HR ҷудо мекунад.';
      }
      // 10. AI Bot Identity
      else if (lowerInput.match(/кисти|кто ты|who are you|бот|bot|ai/i)) {
         aiResponse = chatLang === 'ru' ? 'Я искусственный интеллект, созданный специально для AII JOB. Я знаю всё о нашей платформе и готов помочь вам в построении карьеры!' : chatLang === 'en' ? 'I am an artificial intelligence created specifically for AII JOB. I know everything about our platform and am ready to help you build your career!' : 'Ман зеҳни сунъӣ ҳастам, ки махсус барои AII JOB сохта шудааст. Ман дар бораи платформаи мо ҳама чизро медонам ва омодаам дар сохтани касбатон ба шумо кӯмак кунам!';
      }
      // 11. Praise / Thanks
      else if (lowerInput.match(/рахмат|раҳмат|ташаккур|спасибо|thanks|thank you|зўр|супер|super|cool|хуб/i)) {
         aiResponse = chatLang === 'ru' ? 'Пожалуйста! Рад был помочь. Если у вас появятся еще вопросы о AII JOB, просто напишите мне.' : chatLang === 'en' ? 'You\'re welcome! Glad I could help. If you have any more questions about AII JOB, just let me know.' : 'Саломат бошед! Хурсандам, ки кӯмак карда тавонистам. Агар саволҳои дигар дар бораи AII JOB дошта бошед, ба ман нависед.';
      }
      // Default (Smart Catch-all)
      else {
        const fallbacksRu = [
          'Отличный вопрос! Наша платформа AII JOB — это мощный инструмент для нетворкинга и поиска работы. Чем конкретно я могу вам помочь?',
          'Я анализирую ваш запрос... Как ИИ-ассистент AII JOB, я рекомендую вам заполнить профиль на 100%, чтобы получить максимум от платформы.',
          'Интересно! Вы знаете, что на AII JOB более 10,000 активных вакансий? Перейдите в раздел Jobs, чтобы найти работу мечты.'
        ];
        const fallbacksEn = [
          'Great question! Our AII JOB platform is a powerful tool for networking and job searching. How exactly can I help you?',
          'I am analyzing your request... As the AII JOB AI assistant, I recommend completing your profile to 100% to get the most out of the platform.',
          'Interesting! Did you know there are over 10,000 active vacancies on AII JOB? Go to the Jobs section to find your dream job.'
        ];
        const fallbacksTj = [
          'Саволи олӣ! Платформаи AII JOB як воситаи пурқувват барои шабакасозӣ ва ёфтани кор аст. Ман ба шумо чӣ гуна кӯмак карда метавонам?',
          'Ман дархости шуморо таҳлил карда истодаам... Ҳамчун ёвари AII JOB, тавсия медиҳам, ки профили худро 100% пур кунед, то аз платформа бештар фоида гиред.',
          'Аҷиб! Оё медонед, ки дар AII JOB беш аз 10,000 ҷойҳои кории фаъол мавҷуд аст? Ба бахши Jobs гузаред, то кори орзуи худро пайдо кунед.'
        ];
        
        const randomIndex = Math.floor(Math.random() * 3);
        aiResponse = chatLang === 'ru' ? fallbacksRu[randomIndex] : chatLang === 'en' ? fallbacksEn[randomIndex] : fallbacksTj[randomIndex];
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: aiResponse, sender: 'ai' }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="relative group flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full text-white shadow-[0_10px_40px_rgba(0,87,183,0.4)] hover:shadow-[0_10px_50px_rgba(0,87,183,0.6)] transition-all hover:scale-110"
          >
            <div className="absolute -top-12 right-0 whitespace-nowrap bg-white dark:bg-[#1e293b] text-slate-900 dark:text-white px-4 py-2 rounded-2xl shadow-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-200 dark:border-white/10">
              {language === 'ru' ? 'Спросите ИИ' : language === 'en' ? 'Ask AI' : 'Аз AI пурсед'}
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white dark:bg-[#1e293b] rotate-45 border-b border-r border-slate-200 dark:border-white/10" />
            </div>
            
            <Brain className="w-8 h-8" />
            
            {/* Pulsing ring */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-50" />
            <div className="absolute -inset-1 rounded-full border border-cyan-300 animate-pulse opacity-30" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-0 right-0 w-[380px] h-[600px] max-h-[80vh] flex flex-col bg-white dark:bg-[#0f172a] rounded-3xl shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-4 flex items-center justify-between shadow-md z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-black text-white text-lg leading-tight">AII JOB Bot</h3>
                  <p className="text-white/70 text-xs font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 bg-slate-50 dark:bg-[#060a16] space-y-4">
              {messages.map((msg) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-[#0057b7]' : 'bg-gradient-to-br from-blue-500 to-cyan-500'}`}>
                      {msg.sender === 'user' ? <User className="w-4 h-4 text-white" /> : <Brain className="w-4 h-4 text-white" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-[14px] leading-relaxed shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-[#0057b7] text-white rounded-tr-sm' 
                        : 'bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/5 text-slate-800 dark:text-white rounded-tl-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="flex gap-2 max-w-[80%] flex-row">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    <div className="p-4 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/5 rounded-tl-sm flex items-center gap-1.5 shadow-sm">
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-blue-500 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-blue-500 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-blue-500 rounded-full" />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-[#0f172a] border-t border-slate-200 dark:border-white/10 z-10">
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-[#1e293b] p-1.5 rounded-full border border-slate-200 dark:border-white/5">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={language === 'ru' ? 'Напишите сообщение...' : language === 'en' ? 'Type a message...' : 'Пайём нависед...'}
                  className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-white/40"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-[#0057b7] hover:bg-blue-600 disabled:opacity-50 disabled:hover:bg-[#0057b7] rounded-full flex items-center justify-center text-white transition-colors shrink-0"
                >
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </div>
              <div className="text-center mt-3 flex justify-center items-center gap-1">
                <Sparkles className="w-3 h-3 text-blue-400" />
                <span className="text-[10px] font-bold text-slate-400 dark:text-white/40 uppercase tracking-widest">Powered by AII JOB</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatWidget;
