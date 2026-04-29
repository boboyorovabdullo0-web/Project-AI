import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../AppContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, Globe, AlertCircle, Sun, Moon, Languages, Brain } from 'lucide-react';

const RegisterWexie = () => {
  const { register, theme, toggleTheme, language, setLanguage, t } = useApp();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    role: 'Candidate'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showLangMenu, setShowLangMenu] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');
    try {
      await register(formData);
      // API returns 201 with no token — show success and redirect to login
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const l = t.login;

  return (
    <div className={`min-h-screen flex items-center justify-center p-10 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#020617]' : 'bg-slate-50'}`}>
      
      <div className="fixed top-10 right-10 flex items-center gap-4">
         <div className="relative">
            <button onClick={() => setShowLangMenu(!showLangMenu)} className="p-4 bg-white dark:bg-[#1e293b] rounded-[20px] shadow-xl border border-slate-100 dark:border-white/5">
               <Languages className="w-5 h-5 text-slate-500" />
            </button>
            {showLangMenu && (
               <div className="absolute top-full right-0 mt-3 w-40 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-white/10 rounded-[24px] shadow-3xl overflow-hidden z-50">
                  {['en', 'ru', 'tg'].map(lang => (
                     <button key={lang} onClick={() => { setLanguage(lang as any); setShowLangMenu(false); }} className={`w-full px-6 py-4 text-sm font-bold text-left hover:bg-slate-50 dark:hover:bg-white/5 uppercase ${language === lang ? 'text-[#0057b7]' : 'text-slate-500'}`}>{lang}</button>
                  ))}
               </div>
            )}
         </div>
         <button onClick={toggleTheme} className="p-4 bg-white dark:bg-[#1e293b] rounded-[20px] shadow-xl border border-slate-100 dark:border-white/5">
            {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-500" />}
         </button>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl w-full bg-white dark:bg-[#0f172a] p-16 rounded-[60px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-white/5">
         <div className="text-center mb-16">
            <div className="w-24 h-24 bg-[#0057b7] rounded-[30px] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-blue-500/30">
               <Brain className="text-white w-12 h-12" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter">{l.signupLink}</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Join the future of professionals</p>
         </div>

         <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
               <div className="p-5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-[24px] text-sm font-bold flex items-center gap-4">
                  <AlertCircle className="w-6 h-6" /> {error}
               </div>
            )}

            {success && (
               <div className="p-5 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-[24px] text-sm font-bold flex items-center gap-4">
                  ✅ {success}
               </div>
            )}

            <div className="space-y-3">
               <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-4">Full Name</label>
               <input 
                  type="text" 
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-[#1e293b] border-3 border-transparent focus:border-[#0057b7]/20 focus:bg-white dark:focus:bg-transparent rounded-[24px] py-5 px-8 text-lg font-bold text-slate-900 dark:text-white transition-all outline-none"
                  placeholder="John Doe"
                  required
               />
            </div>

            <div className="space-y-3">
               <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-4">{l.email}</label>
               <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-[#1e293b] border-3 border-transparent focus:border-[#0057b7]/20 focus:bg-white dark:focus:bg-transparent rounded-[24px] py-5 px-8 text-lg font-bold text-slate-900 dark:text-white transition-all outline-none"
                  placeholder="name@company.com"
                  required
               />
            </div>

            <div className="space-y-3">
               <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-4">Phone Number</label>
               <input 
                  type="tel" 
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-[#1e293b] border-3 border-transparent focus:border-[#0057b7]/20 focus:bg-white dark:focus:bg-transparent rounded-[24px] py-5 px-8 text-lg font-bold text-slate-900 dark:text-white transition-all outline-none"
                  placeholder="Phone Number"
               />
            </div>

            <div className="space-y-3">
               <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-4">{l.password}</label>
               <input 
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-[#1e293b] border-3 border-transparent focus:border-[#0057b7]/20 focus:bg-white dark:focus:bg-transparent rounded-[24px] py-5 px-8 text-lg font-bold text-slate-900 dark:text-white transition-all outline-none"
                  placeholder="••••••••"
                  required
               />
            </div>

            <button 
               type="submit" 
               disabled={isLoading}
               className="w-full bg-[#0057b7] text-white py-6 rounded-[30px] font-black text-lg uppercase tracking-widest hover:bg-[#004182] transition-all shadow-2xl shadow-blue-500/40 disabled:opacity-50"
            >
               {isLoading ? '...' : l.signupLink}
            </button>
         </form>

         <p className="mt-12 text-center text-lg font-bold text-slate-400">
            Already have an account? <Link to="/login" className="text-[#0057b7] hover:underline">{l.signin}</Link>
         </p>
      </motion.div>
    </div>
  );
};

export default RegisterWexie;
