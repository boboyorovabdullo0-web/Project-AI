import React from 'react';
import { 
  Search, Bell, MessageSquare, Users, Home, Briefcase, 
  LayoutDashboard, Brain, FileText, ChevronRight, UserPlus,
  User, TrendingUp, Zap, FileSearch, Sparkles, LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeLangToggle from './ThemeLangToggle';

const Dashboard = () => {
  const navigate = useNavigate();
  const { t, user, language, theme, logout } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = React.useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t.dashboard.panels.morning;
    if (hour < 18) return t.dashboard.panels.afternoon;
    return t.dashboard.panels.evening;
  };

  const greeting = getGreeting();

  return (
    <>
      {/* Main Layout Grid */}
      <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row gap-8 p-6 lg:p-10">
        
        {/* Left Sidebar */}
        <aside className="w-full lg:w-[260px] shrink-0 flex flex-col">
          {/* User Profile Summary */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
               <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                {user?.fullName || user?.first_name ? `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || user?.fullName : 'User'}
              </h3>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">Senior UI Architect</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full flex items-center gap-4 px-4 py-3.5 bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400 rounded-xl font-bold text-sm transition-all"
            >
              <LayoutDashboard className="w-5 h-5" /> {t.dashboard.nav.dashboard}
            </button>
            <button 
              onClick={() => navigate('/home')}
              className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all"
            >
              <Home className="w-5 h-5" /> {t.dashboard.nav.home}
            </button>
            <button onClick={() => navigate('/applications')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <FileText className="w-5 h-5" /> {t.dashboard.nav.apps}
            </button>
            <button onClick={() => navigate('/messages')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <MessageSquare className="w-5 h-5" /> {t.dashboard.nav.messages}
            </button>
            <button onClick={() => navigate('/jobs')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <Briefcase className="w-5 h-5" /> {t.dashboard.nav.jobs}
            </button>
          </nav>

          {/* Post a Job Button */}
          <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] text-white font-black text-sm rounded-xl py-4 mt-10 hover:bg-blue-700 transition-colors shadow-[0_8px_30px_rgba(0,87,183,0.3)] dark:shadow-none">
            {t.jobs.postJob}
          </button>
        </aside>

        {/* Center Content */}
        <main className="flex-1 min-w-0 flex flex-col gap-8">
          
          {/* Greeting */}
          <div>
            <h2 className="text-[28px] md:text-[34px] font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
              {greeting}, {user?.first_name || user?.fullName?.split(' ')[0] || 'User'}.
            </h2>
            <p className="text-[15px] text-slate-500 dark:text-slate-400 font-medium">
              {t.dashboard.panels.pipeline}
            </p>
          </div>

          {/* 4 Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* Card 1 */}
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group hover:border-blue-200 dark:hover:border-blue-500/30 transition-all">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.dashboard.panels.profileViews}</h4>
                <TrendingUp className="w-4 h-4 text-[#0057b7] dark:text-blue-400" />
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-black text-slate-900 dark:text-white">1,284</span>
                <span className="text-xs font-bold text-emerald-500 mb-1">+12%</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#0057b7] to-blue-300" />
            </div>

            {/* Card 2 */}
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group hover:border-blue-200 dark:hover:border-blue-500/30 transition-all">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.dashboard.panels.appStats}</h4>
                <FileText className="w-4 h-4 text-[#0057b7] dark:text-blue-400" />
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-black text-slate-900 dark:text-white">42</span>
                <span className="text-xs font-bold text-[#0057b7] dark:text-blue-400 mb-1">{t.dashboard.panels.active}</span>
              </div>
              <div className="absolute bottom-0 left-0 w-[40%] h-1 bg-[#0057b7] rounded-r-full" />
              <div className="absolute bottom-0 left-[40%] w-[60%] h-1 bg-slate-100 dark:bg-white/5" />
            </div>

            {/* Card 3 */}
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group hover:border-blue-200 dark:hover:border-blue-500/30 transition-all">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.dashboard.panels.activeJobs}</h4>
                <Briefcase className="w-4 h-4 text-[#0057b7] dark:text-blue-400" />
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-black text-slate-900 dark:text-white">08</span>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-1">{t.dashboard.panels.inReview}</span>
              </div>
              <div className="absolute bottom-0 left-0 w-[20%] h-1 bg-slate-200 dark:bg-white/20 rounded-r-full" />
              <div className="absolute bottom-0 left-[20%] w-[80%] h-1 bg-slate-50 dark:bg-transparent" />
            </div>

            {/* Card 4 */}
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group hover:border-blue-200 dark:hover:border-blue-500/30 transition-all">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.dashboard.panels.messages}</h4>
                <MessageSquare className="w-4 h-4 text-[#0057b7] dark:text-blue-400" />
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-black text-slate-900 dark:text-white">15</span>
                <span className="text-xs font-bold text-red-500 mb-1">{t.dashboard.panels.unread}</span>
              </div>
              <div className="absolute bottom-0 left-0 w-[60%] h-1 bg-red-500 rounded-r-full" />
              <div className="absolute bottom-0 left-[60%] w-[40%] h-1 bg-slate-100 dark:bg-white/5" />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[#f8fafc] dark:bg-[#1e293b] rounded-[2rem] p-8 border border-slate-200 dark:border-white/10 shadow-sm relative">
            <div className="absolute inset-0 bg-white dark:bg-transparent rounded-[2rem] opacity-50 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-[18px] font-bold text-slate-900 dark:text-white">{t.dashboard.panels.recentActivity}</h3>
                <button onClick={() => navigate('/notifications')} className="text-sm font-bold text-[#0057b7] dark:text-blue-400 hover:underline">{t.dashboard.panels.viewAll}</button>
              </div>

              <div className="space-y-8">
                {/* Item 1 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-blue-100 dark:bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-200 dark:border-blue-500/30">
                    <UserPlus className="w-5 h-5 text-[#0057b7] dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-slate-900 dark:text-white leading-relaxed">
                      Sarah Jenkins <span className="font-medium text-slate-600 dark:text-slate-300">viewed your UI Architect portfolio and endorsed your skill in</span> Figma Typography.
                    </p>
                    <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">2 hours ago</p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-blue-100 dark:bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-200 dark:border-blue-500/30">
                    <Briefcase className="w-5 h-5 text-[#0057b7] dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                      Your application for <span className="font-bold text-slate-900 dark:text-white">Lead Product Designer at Luminal Tech</span> was moved to "Interviewing".
                    </p>
                    <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">5 hours ago</p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-orange-100 dark:bg-orange-500/20 rounded-full flex items-center justify-center border border-orange-200 dark:border-orange-500/30">
                    <FileText className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                      New article match: <span className="font-bold text-slate-900 dark:text-white">"Scaling Design Systems in Multi-Tenant Architectures"</span> is trending in your network.
                    </p>
                    <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Yesterday</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Completeness */}
          <div className="bg-white dark:bg-[#1e293b] rounded-[2rem] p-8 border border-slate-200 dark:border-white/10 shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-32 h-32 shrink-0">
              {/* Circular Progress SVG */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100 dark:text-white/5" />
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.85)} className="text-[#0057b7] dark:text-blue-500" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-black text-slate-900 dark:text-white">85%</span>
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Profile Completeness</h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6 leading-relaxed max-w-lg">
                Your profile is strong, but you're missing <span className="font-bold text-slate-900 dark:text-white">3 Key Performance Indicators</span> from your previous role at DesignFlow.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <button onClick={() => navigate('/profile')} className="px-6 py-2.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 text-[#0057b7] dark:text-blue-400 font-bold text-sm rounded-full transition-colors border border-blue-200 dark:border-blue-500/30">
                  Add Metrics
                </button>
                <button onClick={() => navigate('/profile')} className="px-6 py-2.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-bold text-sm transition-colors">
                  Upload Case Study
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-full lg:w-[320px] shrink-0 flex flex-col gap-6">
          
          {/* AI Power Panel */}
          <div className="bg-gradient-to-br from-[#0057b7] to-blue-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-500/20 border border-blue-500/50">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <h3 className="font-bold text-lg">{t.dashboard.panels.aiPower}</h3>
            </div>

            <div className="space-y-3">
              <button onClick={() => navigate('/profile')} className="w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl transition-colors border border-white/10 group">
                <div className="flex items-center gap-3">
                  <FileSearch className="w-5 h-5 text-blue-200" />
                  <span className="font-bold text-sm">{t.dashboard.panels.analyzeCv}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-blue-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <button onClick={() => navigate('/jobs')} className="w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl transition-colors border border-white/10 group">
                <div className="flex items-center gap-3">
                  <Brain className="w-5 h-5 text-blue-200" />
                  <span className="font-bold text-sm">{t.dashboard.panels.skillGap}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-blue-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <button onClick={() => navigate('/applications')} className="w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl transition-colors border border-white/10 group">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-blue-200" />
                  <span className="font-bold text-sm">{t.dashboard.panels.optimizeHeadlines}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-blue-200 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Industry Insights */}
          <div className="bg-[#f8fafc] dark:bg-[#1e293b] rounded-[1.5rem] p-6 border border-slate-200 dark:border-white/10">
            <h3 className="font-bold text-slate-900 dark:text-white mb-6">{t.dashboard.panels.industryInsights}</h3>
            
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-[11px] font-bold mb-2">
                  <span className="text-slate-700 dark:text-slate-300">{t.dashboard.panels.demand}</span>
                  <span className="text-[#0057b7] dark:text-blue-400">+14%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-[#0057b7] rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-bold mb-2">
                  <span className="text-slate-700 dark:text-slate-300">{t.dashboard.panels.leadership}</span>
                  <span className="text-[#0057b7] dark:text-blue-400">+6%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[60%] h-full bg-[#0057b7] rounded-full" />
                </div>
              </div>
            </div>

            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-6 leading-relaxed">
              Based on hiring trends within FinTech and Enterprise SaaS over the last 30 days.
            </p>
          </div>

          {/* You may know */}
          <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] p-6 border border-slate-200 dark:border-white/10">
            <h3 className="font-bold text-slate-900 dark:text-white mb-6">{t.connections.tabs.discover}</h3>
            
            <div className="space-y-4">
              {/* Person 1 */}
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Elena" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors">Elena Vance</h4>
                    <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Design Lead @ Meta</p>
                  </div>
                </div>
                <button onClick={() => navigate('/connections')} className="text-[#0057b7] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-full transition-colors">
                  <UserPlus className="w-4 h-4" />
                </button>
              </div>

              {/* Person 2 */}
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" alt="Marcus" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors">Marcus Thorne</h4>
                    <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">VP Engineering @ Adobe</p>
                  </div>
                </div>
                <button onClick={() => navigate('/connections')} className="text-[#0057b7] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-full transition-colors">
                  <UserPlus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          
        </aside>

      </div>
    </>
  );
};

export default Dashboard;
