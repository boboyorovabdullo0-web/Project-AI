import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../AppContext';

const ThemeLangToggle = () => {
  const { theme, toggleTheme, language, setLanguage } = useApp();
  const [showLangMenu, setShowLangMenu] = useState(false);

  return (
    <div className="flex items-center gap-3">
      {/* Theme Toggle */}
      <button 
        onClick={toggleTheme} 
        className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-300 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/5 transition-all text-slate-600 dark:text-white/80"
      >
        {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      {/* Language Selector */}
      <div className="relative">
        <button 
          onClick={() => setShowLangMenu(!showLangMenu)} 
          className="flex items-center gap-2 h-10 px-4 rounded-xl border border-slate-300 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/5 transition-all"
        >
          <img 
            src={language === 'ru' ? 'https://flagcdn.com/w40/ru.png' : language === 'en' ? 'https://flagcdn.com/w40/us.png' : 'https://flagcdn.com/w40/tj.png'} 
            alt="flag" 
            className="w-4 h-4 rounded-full object-cover" 
          />
          <span className="text-sm font-semibold text-slate-700 dark:text-white/90 capitalize">
            {language === 'tg' ? 'Tg' : language === 'ru' ? 'Ru' : 'En'}
          </span>
        </button>
        <AnimatePresence>
          {showLangMenu && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 10 }} 
              className="absolute right-0 mt-2 w-32 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
            >
              {['en', 'ru', 'tg'].map(lang => (
                <button 
                  key={lang} 
                  onClick={() => { setLanguage(lang as any); setShowLangMenu(false); }} 
                  className="w-full px-4 py-3 text-sm font-semibold text-left hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center gap-3 text-slate-800 dark:text-white"
                >
                  <img 
                    src={lang === 'ru' ? 'https://flagcdn.com/w40/ru.png' : lang === 'en' ? 'https://flagcdn.com/w40/us.png' : 'https://flagcdn.com/w40/tj.png'} 
                    alt="flag" 
                    className="w-4 h-4 rounded-full object-cover" 
                  />
                  <span className="capitalize">{lang === 'tg' ? 'Tg' : lang === 'ru' ? 'Ru' : 'En'}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ThemeLangToggle;
