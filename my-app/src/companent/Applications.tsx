import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../AppContext';
import { 
  Search, LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Brain, 
  ChevronRight, Download, UserPlus, Filter, ChevronDown, LayoutGrid, List,
  Settings, HelpCircle, MoreHorizontal, User, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeLangToggle from './ThemeLangToggle';

const Applications = () => {
  const navigate = useNavigate();
  const { jobId } = useParams<{ jobId: string }>();
  const { user, token, logout } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  const [applications, setApplications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All Status');

  const API_URL = import.meta.env.VITE_API_URL;

  const mockCandidates = [
    { id: 1, name: 'Sarah Jenkins', role: 'Lead Designer @ Apple', score: 96, status: 'INTERVIEWING', date: 'Oct 12, 2023', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
    { id: 2, name: 'Marcus Chen', role: 'Senior UX @ Meta', score: 82, status: 'NEW', date: 'Oct 14, 2023', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
    { id: 3, name: 'Amara Okafor', role: 'Design Lead @ Spotify', score: 89, status: 'SCREENING', date: 'Oct 11, 2023', avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=150' },
    { id: 4, name: 'Julian Rossi', role: 'UI Designer @ Airbnb', score: 71, status: 'REJECTED', date: 'Oct 09, 2023', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' },
    { id: 5, name: 'Elena Rodriguez', role: 'Principal Designer @ Netflix', score: 94, status: 'OFFERED', date: 'Oct 05, 2023', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' }
  ];

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const targetJobId = jobId || '1'; 
        const response = await fetch(`${API_URL}/api/JobApplication/by-job/${targetJobId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'accept': 'application/json'
          }
        });
        
        if (response.ok) {
          const result = await response.json();
          // If the API returns empty list or data, we map it. For the demo to match Figma exactly, 
          // we use the mock data if API data is empty or missing expected fields.
          if (result.data && result.data.length > 0) {
              setApplications(result.data);
          } else {
              setApplications(mockCandidates);
          }
        } else {
          setApplications(mockCandidates);
        }
      } catch (error) {
        console.error('Error fetching applications:', error);
        setApplications(mockCandidates);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, [jobId, token]);

  const getStatusStyle = (status: string) => {
    switch(status.toUpperCase()) {
      case 'INTERVIEWING': return 'text-blue-600 bg-blue-50 border border-blue-100';
      case 'NEW': return 'text-slate-500 bg-slate-100 border border-slate-200';
      case 'SCREENING': return 'text-orange-600 bg-orange-50 border border-orange-100';
      case 'REJECTED': return 'text-red-600 bg-red-50 border border-red-100';
      case 'OFFERED': return 'text-[#0057b7] bg-blue-50 border border-blue-100';
      default: return 'text-slate-600 bg-slate-50 border border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Top Navbar */}
      <header className="h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-10">
          <h1 
            onClick={() => navigate('/')} 
            className="text-xl font-black text-[#0057b7] dark:text-blue-400 tracking-tight cursor-pointer uppercase"
          >
            AII JOB
          </h1>
          
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">Jobs</button>
            <button onClick={() => navigate('/messages')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">Messaging</button>
            <button onClick={() => navigate('/connections')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">Connections</button>
            <button onClick={() => navigate('/notifications')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] dark:hover:text-blue-400 transition-colors">Notifications</button>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative hidden md:flex items-center gap-4">
            <div className="relative">
               <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
               <input 
                 type="text" 
                 placeholder="Search candidates..." 
                 className="pl-12 pr-4 py-2.5 bg-slate-100 dark:bg-white/5 border-none rounded-full text-sm w-[250px] focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white outline-none transition-all placeholder:text-slate-400"
               />
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 transition-colors">
               <HelpCircle className="w-5 h-5" />
            </button>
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
                   <button onClick={() => { setIsProfileMenuOpen(false); navigate('/profile'); }} className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-3"><User className="w-4 h-4" /> Profile</button>
                   <button onClick={() => { setIsProfileMenuOpen(false); logout(); navigate('/login'); }} className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400 transition-colors flex items-center gap-3"><LogOut className="w-4 h-4" /> Logout</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)] max-w-[1500px]">
        
        {/* Left Navigation Sidebar */}
        <aside className="w-full lg:w-[260px] flex flex-col bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-white/10 px-6 py-8 shrink-0">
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

          <nav className="flex-1 space-y-1">
            <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </button>
            <button onClick={() => navigate('/home')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <HomeIcon className="w-5 h-5" /> Home
            </button>
            <button onClick={() => navigate('/applications')} className="w-full flex items-center gap-4 px-4 py-3.5 bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400 rounded-xl font-bold text-sm transition-all">
              <FileText className="w-5 h-5" /> Applications
            </button>
            <button onClick={() => navigate('/messages')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <MessageSquare className="w-5 h-5" /> Messages
            </button>
            <button onClick={() => navigate('/jobs')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <Brain className="w-5 h-5" /> Jobs
            </button>
          </nav>

          <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm flex items-center justify-center gap-2">
            Post a Job
          </button>
        </aside>

        {/* Center Content */}
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-[1100px] mx-auto">
             
             {/* Header Section */}
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                   <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-3">
                      <span>Active Jobs</span>
                      <ChevronRight className="w-3 h-3" />
                      <span className="text-[#0057b7]">Senior Product Designer</span>
                   </div>
                   <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Job Applications</h1>
                   <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Manage and review candidates for the Senior Product Designer<br/>role. You have 24 new applications today.</p>
                </div>
                <div className="flex items-center gap-3">
                   <button className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 px-5 py-2.5 rounded-xl font-bold text-sm transition-colors">
                      Download Report
                   </button>
                   <button className="flex items-center gap-2 bg-[#0057b7] hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors shadow-sm">
                      Invite Candidate
                   </button>
                </div>
             </div>

             {/* Stats Cards */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-white dark:bg-[#1e293b] rounded-[20px] p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                   <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">TOTAL APPLICANTS</h4>
                   <p className="text-3xl font-black text-slate-900 dark:text-white mb-2">142</p>
                   <p className="text-xs font-bold text-[#0057b7] flex items-center gap-1">↗ +12% from last week</p>
                </div>
                
                <div className="bg-white dark:bg-[#1e293b] rounded-[20px] p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                   <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">INTERVIEWING</h4>
                   <p className="text-3xl font-black text-[#0057b7] mb-2">18</p>
                   <p className="text-xs font-medium text-slate-500">Scheduled this week: 5</p>
                </div>

                <div className="bg-white dark:bg-[#1e293b] rounded-[20px] p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                   <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">AVG. MATCH SCORE</h4>
                   <p className="text-3xl font-black text-[#0057b7] mb-2">84%</p>
                   <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden mt-3">
                      <div className="h-full w-[84%] bg-[#0057b7] rounded-full" />
                   </div>
                </div>

                <div className="bg-white dark:bg-[#1e293b] rounded-[20px] p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                   <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">TIME TO HIRE</h4>
                   <p className="text-3xl font-black text-slate-900 dark:text-white mb-2">14d</p>
                   <p className="text-xs font-bold text-red-500 flex items-center gap-1">⚠ Urgent: 3 roles open &gt; 30d</p>
                </div>
             </div>

             {/* Filters Bar */}
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2 flex-wrap">
                   <span className="text-xs font-bold text-slate-500 mr-2">Filter by:</span>
                   {['All Status', 'New', 'Screening', 'Offered'].map(filter => (
                      <button 
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${activeFilter === filter ? 'bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white' : 'bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                      >
                         {filter}
                      </button>
                   ))}
                </div>
                
                <div className="flex items-center gap-4">
                   <button className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                      Match Score: <span className="text-[#0057b7]">High to Low</span> <ChevronDown className="w-3 h-3" />
                   </button>
                   <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-lg">
                      <button className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-white shadow-sm transition-all"><LayoutGrid className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-md text-[#0057b7] bg-white dark:bg-[#1e293b] shadow-sm transition-all"><List className="w-4 h-4" /></button>
                   </div>
                </div>
             </div>

             {/* Candidates Table */}
             <div className="bg-white dark:bg-[#1e293b] rounded-[24px] border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden mb-8">
                <div className="overflow-x-auto">
                   <table className="w-full text-left border-collapse">
                      <thead>
                         <tr className="border-b border-slate-100 dark:border-white/5">
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">CANDIDATE</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">MATCH SCORE</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">STATUS</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">APPLIED</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap text-right">ACTIONS</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                         {isLoading ? (
                            <tr><td colSpan={5} className="px-6 py-10 text-center"><div className="animate-spin w-6 h-6 border-2 border-[#0057b7] border-t-transparent rounded-full mx-auto" /></td></tr>
                         ) : applications.map((candidate, idx) => (
                            <tr key={candidate.id || idx} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                               <td className="px-6 py-4">
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-white/10">
                                        <img src={candidate.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(candidate.name || 'U')}&background=random`} alt={candidate.name} className="w-full h-full object-cover" />
                                     </div>
                                     <div>
                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors">{candidate.name}</h4>
                                        <p className="text-xs font-medium text-slate-500">{candidate.role || 'Applicant'}</p>
                                     </div>
                                  </div>
                               </td>
                               <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                     <div className="w-24 h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#0057b7]" style={{ width: `${candidate.score || 0}%` }} />
                                     </div>
                                     <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{candidate.score || 0}%</span>
                                  </div>
                               </td>
                               <td className="px-6 py-4">
                                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getStatusStyle(candidate.status)}`}>
                                     {candidate.status}
                                  </span>
                               </td>
                               <td className="px-6 py-4">
                                  <span className="text-xs font-medium text-slate-500 whitespace-nowrap">{candidate.date || new Date().toLocaleDateString()}</span>
                               </td>
                               <td className="px-6 py-4 text-right">
                                  <button className="text-slate-400 hover:text-[#0057b7] transition-colors p-2">
                                     <MoreHorizontal className="w-5 h-5" />
                                  </button>
                               </td>
                            </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
                
                {/* Pagination Footer */}
                <div className="px-6 py-4 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                   <p className="text-xs font-medium text-slate-500">Showing 1-10 of 142 candidates</p>
                   <div className="flex items-center gap-1">
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-slate-600 transition-colors"><ChevronRight className="w-4 h-4 rotate-180" /></button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0057b7] text-white font-bold text-xs shadow-sm">1</button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 font-bold text-xs transition-colors">2</button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 font-bold text-xs transition-colors">3</button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-slate-600 transition-colors"><ChevronRight className="w-4 h-4" /></button>
                   </div>
                </div>
             </div>

             {/* Bottom Insights Area */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* AI Matching Insights */}
                <div className="lg:col-span-2 bg-[#0057b7] rounded-[24px] p-8 text-white relative overflow-hidden shadow-md">
                   <div className="relative z-10">
                      <h3 className="text-xl font-black mb-3">AI Matching Insights</h3>
                      <p className="text-sm font-medium text-blue-100 leading-relaxed max-w-md mb-6">
                         Our algorithm suggests that Sarah Jenkins and Elena Rodriguez have the highest correlation with your team's current design language and technical stack.
                      </p>
                      <button className="bg-white text-[#0057b7] px-6 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">
                         Compare Top 5 Candidates
                      </button>
                   </div>
                   {/* Background decoration */}
                   <div className="absolute right-0 bottom-0 opacity-10">
                      <Brain className="w-48 h-48 -mr-10 -mb-10" />
                   </div>
                </div>

                {/* Pipeline Health */}
                <div className="bg-slate-100 dark:bg-[#1e293b] rounded-[24px] p-8 border border-slate-200 dark:border-white/10 shadow-sm">
                   <h3 className="text-sm font-black text-slate-900 dark:text-white mb-6">Pipeline Health</h3>
                   
                   <div className="space-y-5">
                      <div>
                         <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                            <span className="text-slate-500">UI SKILLS</span>
                            <span className="text-slate-900 dark:text-white">HIGH</span>
                         </div>
                         <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full w-[85%] bg-[#0057b7]" />
                         </div>
                      </div>

                      <div>
                         <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                            <span className="text-slate-500">CULTURAL FIT</span>
                            <span className="text-slate-900 dark:text-white">TARGETING</span>
                         </div>
                         <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full w-[60%] bg-[#0057b7]" />
                         </div>
                      </div>
                   </div>

                   <p className="text-[11px] font-medium text-slate-500 mt-6 leading-relaxed">
                      Updating in real-time based on new submissions.
                   </p>
                </div>

             </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Applications;
