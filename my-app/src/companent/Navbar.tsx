import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, LogOut, Languages, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../AppContext';
import ThemeLangToggle from './ThemeLangToggle';

const Navbar = () => {
  const navigate = useNavigate();
  const { t, user, logout } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  return (
    <header className="h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-10">
        <h1 
          onClick={() => navigate('/')} 
          className="text-xl font-black text-[#0057b7] dark:text-blue-400 tracking-tight cursor-pointer uppercase"
        >
          AII JOB
        </h1>
        
        <nav className="hidden lg:flex items-center gap-8">
          <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">
            {t.dashboard.nav.jobs}
          </button>
          <button onClick={() => navigate('/messages')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">
            {t.dashboard.nav.messages}
          </button>
          <button onClick={() => navigate('/connections')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">
            {t.dashboard.nav.network}
          </button>
          <button onClick={() => navigate('/notifications')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">
            {t.dashboard.nav.notifications}
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder={t.messages.searchPlaceholder} 
            className="pl-12 pr-4 py-2.5 bg-slate-100 dark:bg-white/5 border-none rounded-full text-sm w-[300px] focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white outline-none transition-all placeholder:text-slate-400"
          />
        </div>
        <ThemeLangToggle />
        <div className="relative">
          <button 
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-white/10 flex items-center justify-center text-[#0057b7] dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 hover:border-[#0057b7] transition-all overflow-hidden"
          >
            {user?.avatar ? (
               <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            ) : (
               <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} alt="Profile" className="w-full h-full object-cover" />
            )}
          </button>
          <AnimatePresence>
            {isProfileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 10 }} 
                className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden z-50"
              >
                 <button 
                   onClick={() => { setIsProfileMenuOpen(false); navigate('/profile'); }} 
                   className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-3"
                 >
                   <User className="w-4 h-4" /> {t.dashboard.nav.me}
                 </button>
                 <button 
                   onClick={() => { setIsProfileMenuOpen(false); logout(); navigate('/login'); }} 
                   className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400 transition-colors flex items-center gap-3"
                 >
                   <LogOut className="w-4 h-4" /> {t.dashboard.nav.signout}
                 </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
