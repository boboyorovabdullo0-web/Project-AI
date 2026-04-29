import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Lock, Globe, AlertCircle, Sun, Moon, Languages, Brain, 
  CheckCircle2, Rocket, ArrowRight
} from 'lucide-react';

const LoginWexie = () => {
  const { login, theme, toggleTheme, language, setLanguage, t } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showLangMenu, setShowLangMenu] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await login({ email, password });
      navigate('/home');
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const l = t.login;

  return (
    <div className={`min-h-screen flex transition-colors duration-500 ${theme === 'dark' ? 'bg-[#020617]' : 'bg-slate-50'}`}>
      
      <div className="fixed top-6 right-6 flex items-center gap-2 z-50">
         <div className="relative">
            <button onClick={() => setShowLangMenu(!showLangMenu)} className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1e293b] rounded-full shadow-lg border border-slate-100 dark:border-white/5 transition-transform active:scale-95">
               <Languages className="w-4 h-4 text-slate-500" />
            </button>
            <AnimatePresence>
              {showLangMenu && (
                 <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full right-0 mt-2 w-32 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-3xl overflow-hidden">
                    {['en', 'ru', 'tg'].map(lang => (
                       <button key={lang} onClick={() => { setLanguage(lang as any); setShowLangMenu(false); }} className={`w-full px-5 py-3 text-xs font-bold text-left hover:bg-[#0057b7] hover:text-white transition-colors uppercase ${language === lang ? 'text-[#0057b7] bg-blue-50 dark:bg-white/5' : 'text-slate-500'}`}>{lang}</button>
                    ))}
                 </motion.div>
              )}
            </AnimatePresence>
         </div>
         <button onClick={toggleTheme} className="w-10 h-10 flex items-center justify-center bg-white dark:bg-[#1e293b] rounded-full shadow-lg border border-slate-100 dark:border-white/5 transition-transform active:scale-95">
            {theme === 'dark' ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-slate-500" />}
         </button>
      </div>

      <div className="hidden lg:flex w-[40%] bg-gradient-to-br from-[#0057b7] via-[#004182] to-[#002d5a] p-16 flex-col justify-between text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
         <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-[100px]" />
         
         <div className="relative z-10">
            <div className="flex items-center gap-3 mb-24 group cursor-pointer" onClick={() => navigate('/')}>
               <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                  <Brain className="w-6 h-6 text-white" />
               </div>
               <span className="text-xl font-black tracking-tighter uppercase italic">AII JOB</span>
            </div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
               <h1 className="text-5xl font-black leading-[1.1] mb-8 tracking-tight">
                  Connect with <br /> 
                  <span className="text-blue-200">top talent.</span>
               </h1>
               <p className="text-lg text-blue-100/80 font-medium leading-relaxed max-w-sm mb-12">
                  Join the premier ecosystem where high-stakes networking meets AI precision. Your next career milestone starts here.
               </p>
            </motion.div>
         </div>

         <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20 group-hover:bg-[#0057b7] transition-all">
                  <CheckCircle2 className="w-5 h-5" />
               </div>
               <span className="font-bold text-sm text-blue-50">Vetted Professional Network</span>
            </div>
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20 group-hover:bg-[#0057b7] transition-all">
                  <Rocket className="w-5 h-5" />
               </div>
               <span className="font-bold text-sm text-blue-50">AI-Powered Job Matching</span>
            </div>
         </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 md:p-16">
         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
            <div className="mb-10">
               <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">Login</h2>
               <p className="text-slate-500 dark:text-slate-400 font-medium">Stay updated on your professional world</p>
            </div>

            {error && (
               <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl text-xs font-bold flex items-center gap-3 border border-red-100 dark:border-red-900/30">
                  <AlertCircle className="w-5 h-5" /> {error}
               </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
               <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{l.email}</label>
                  <div className="relative">
                     <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-[#1e293b] border-2 border-transparent focus:border-[#0057b7]/30 focus:bg-white dark:focus:bg-[#0f172a] rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white transition-all outline-none"
                        placeholder="name@company.com"
                        required
                     />
                  </div>
               </div>

               <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                     <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{l.password}</label>
                     <Link to="#" className="text-[10px] font-black text-[#0057b7] uppercase hover:underline">{l.forgot}</Link>
                  </div>
                  <div className="relative">
                     <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-[#1e293b] border-2 border-transparent focus:border-[#0057b7]/30 focus:bg-white dark:focus:bg-[#0f172a] rounded-xl py-4 px-5 text-sm font-bold text-slate-900 dark:text-white transition-all outline-none"
                        placeholder="••••••••"
                        required
                     />
                  </div>
               </div>

               <div className="flex items-center gap-3 px-1">
                  <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-[#0057b7] focus:ring-[#0057b7]" />
                  <label htmlFor="remember" className="text-xs font-bold text-slate-500 dark:text-slate-400 cursor-pointer">Remember me</label>
               </div>

               <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-[#0057b7] text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-[#004182] transition-all shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50"
               >
                  {isLoading ? '...' : 'Sign In'}
               </button>

               <div className="relative flex items-center justify-center py-4">
                  <div className="absolute w-full h-px bg-slate-200 dark:bg-white/10" />
                  <span className="relative px-4 bg-white dark:bg-[#020617] text-[10px] font-black text-slate-400 uppercase tracking-widest">or continue with</span>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <button type="button" className="flex items-center justify-center gap-3 bg-slate-100 dark:bg-[#1e293b] py-3.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-all border border-transparent">
                     <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" />
                     Google
                  </button>
                  <button type="button" className="flex items-center justify-center gap-3 bg-slate-100 dark:bg-[#1e293b] py-3.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-all border border-transparent">
                     <img src="https://www.svgrepo.com/show/448234/linkedin.svg" className="w-4 h-4" alt="LinkedIn" />
                     LinkedIn
                  </button>
               </div>

               <p className="text-center text-xs font-bold text-slate-400 pt-6">
                  New to Ledger? <Link to="/register" className="text-[#0057b7] hover:underline">Join now</Link>
               </p>
            </form>
         </motion.div>
      </div>
    </div>
  );
};

export default LoginWexie;

