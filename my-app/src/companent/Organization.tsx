import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import { 
  Search, LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Brain, 
  MapPin, Users, Briefcase, ExternalLink, UserPlus, MoreHorizontal, User, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeLangToggle from './ThemeLangToggle';

const Organization = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, token, logout } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  const [organization, setOrganization] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        // We fetch the organization by id, or if no id, we fetch the first one or a default
        const targetId = id || '1'; 
        const response = await fetch(`${API_URL}/api/Organization/${targetId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'accept': 'text/plain'
          }
        });
        
        if (response.ok) {
          const result = await response.json();
          setOrganization(result.data);
        } else {
          // Fallback to mock data if API fails so UI is still visible
          setOrganization({
            id: targetId,
            name: "Structure & Light Collective",
            description: "Structure & Light Collective is a multi-award-winning architectural practice specializing in sustainable urban environments. Founded in 2008, we have pioneered integrated design solutions that harmonize natural light with industrial strength.\n\nOur philosophy is rooted in \"Atmospheric Engineering\"—creating spaces that do more than just house activities; they curate human experiences. With studios in London, Berlin, and Singapore, we work at the intersection of cultural heritage and future-ready technology.",
            type: "Architecture & Urban Planning",
            location: "London, UK",
            logoUrl: null
          });
        }
      } catch (error) {
        console.error('Error fetching organization:', error);
        setOrganization({
            name: "Structure & Light Collective",
            description: "Structure & Light Collective is a multi-award-winning architectural practice specializing in sustainable urban environments. Founded in 2008, we have pioneered integrated design solutions that harmonize natural light with industrial strength.\n\nOur philosophy is rooted in \"Atmospheric Engineering\"—creating spaces that do more than just house activities; they curate human experiences. With studios in London, Berlin, and Singapore, we work at the intersection of cultural heritage and future-ready technology.",
            type: "Architecture & Urban Planning",
            location: "London, UK",
            logoUrl: null
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrganization();
  }, [id, token]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-[#0057b7] border-t-transparent rounded-full" /></div>;
  }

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
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search professional network..." 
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
                   <button onClick={() => { setIsProfileMenuOpen(false); navigate('/profile'); }} className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-3"><User className="w-4 h-4" /> Profile</button>
                   <button onClick={() => { setIsProfileMenuOpen(false); logout(); navigate('/login'); }} className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400 transition-colors flex items-center gap-3"><LogOut className="w-4 h-4" /> Logout</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)] max-w-[1500px]">
        
        {/* Left Sidebar */}
        <aside className="w-full lg:w-[260px] flex flex-col bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-white/10 px-6 py-8 shrink-0">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 mb-4 shadow-sm">
               <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <h3 className="font-bold text-[15px] text-slate-900 dark:text-white">
              {user?.fullName || user?.first_name ? `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || user?.fullName : 'User'}
            </h3>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Senior UI Architect</p>
          </div>

          <nav className="flex-1 space-y-1">
            <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </button>
            <button onClick={() => navigate('/home')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <HomeIcon className="w-5 h-5" /> Home
            </button>
            <button onClick={() => navigate('/applications')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <FileText className="w-5 h-5" /> Applications
            </button>
            <button onClick={() => navigate('/messages')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <MessageSquare className="w-5 h-5" /> Messages
            </button>
            <button onClick={() => navigate('/jobs')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <Brain className="w-5 h-5" /> Jobs
            </button>
          </nav>

          <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm">
            Post a Job
          </button>
        </aside>

        {/* Center Content */}
        <main className="flex-1 bg-[#f3f4f6] dark:bg-[#0f172a] pb-10">
          
          {/* Cover Header */}
          <div className="relative h-[250px] md:h-[300px] w-full bg-slate-300 dark:bg-slate-800">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" alt="Cover" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          <div className="max-w-[1000px] mx-auto px-6 lg:px-8 -mt-20 relative z-10">
            {/* Organization Info Card */}
            <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-6 shadow-md border border-slate-200 dark:border-white/10 flex flex-col md:flex-row gap-6 items-start md:items-center">
              
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white border-4 border-white dark:border-[#1e293b] shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                {organization?.logoUrl ? (
                   <img src={organization.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                ) : (
                   <div className="text-3xl font-black text-[#0057b7]">{organization?.name?.charAt(0) || 'O'}</div>
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-1">{organization?.name}</h1>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">{organization?.type} • {organization?.location}</p>
                
                <div className="flex gap-6">
                  <div>
                    <p className="text-base font-black text-slate-900 dark:text-white">12.4k</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Followers</p>
                  </div>
                  <div>
                    <p className="text-base font-black text-slate-900 dark:text-white">450+</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Employees</p>
                  </div>
                  <div>
                    <p className="text-base font-black text-[#0057b7] dark:text-blue-400">18</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Open Roles</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
                <button className="flex-1 md:flex-none bg-[#0057b7] hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-sm transition-colors">
                  Follow
                </button>
                <button className="flex-1 md:flex-none bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-bold text-sm transition-colors">
                  Website
                </button>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8 mt-8">
              
              {/* Left Column */}
              <div className="space-y-8">
                {/* About Company */}
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-1.5 bg-[#0057b7] rounded-full" />
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">About Company</h2>
                  </div>
                  <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-8 border border-slate-200 dark:border-white/10 shadow-sm">
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-medium">
                      {organization?.description}
                    </p>
                  </div>
                </section>

                {/* Active Jobs */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-1.5 bg-[#0057b7] rounded-full" />
                      <h2 className="text-lg font-black text-slate-900 dark:text-white">Active Jobs</h2>
                    </div>
                    <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-[#0057b7] hover:underline">View all roles</button>
                  </div>
                  
                  <div className="space-y-3">
                    {/* Job 1 */}
                    <div className="bg-white dark:bg-[#1e293b] rounded-[20px] p-5 border border-slate-200 dark:border-white/10 shadow-sm flex justify-between items-center group cursor-pointer hover:border-[#0057b7]/30 transition-all">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-[#0057b7] transition-colors">Senior Urban Designer</h4>
                        <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-500">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> London, HQ</span>
                          <span>•</span>
                          <span className="font-bold text-slate-700 dark:text-slate-300">$95k - $130k</span>
                        </div>
                      </div>
                      <button onClick={() => navigate('/jobs')} className="bg-slate-100 dark:bg-white/5 hover:bg-[#0057b7] hover:text-white text-slate-700 dark:text-slate-300 px-5 py-2 rounded-xl font-bold text-sm transition-colors">
                        Apply
                      </button>
                    </div>

                    {/* Job 2 */}
                    <div className="bg-white dark:bg-[#1e293b] rounded-[20px] p-5 border border-slate-200 dark:border-white/10 shadow-sm flex justify-between items-center group cursor-pointer hover:border-[#0057b7]/30 transition-all">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-[#0057b7] transition-colors">BIM Technical Architect</h4>
                        <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-500">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Remote / Berlin</span>
                          <span>•</span>
                          <span className="font-bold text-slate-700 dark:text-slate-300">$75k - $90k</span>
                        </div>
                      </div>
                      <button onClick={() => navigate('/jobs')} className="bg-slate-100 dark:bg-white/5 hover:bg-[#0057b7] hover:text-white text-slate-700 dark:text-slate-300 px-5 py-2 rounded-xl font-bold text-sm transition-colors">
                        Apply
                      </button>
                    </div>

                    {/* Job 3 */}
                    <div className="bg-white dark:bg-[#1e293b] rounded-[20px] p-5 border border-slate-200 dark:border-white/10 shadow-sm flex justify-between items-center group cursor-pointer hover:border-[#0057b7]/30 transition-all">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-[#0057b7] transition-colors">Lead Sustainability Consultant</h4>
                        <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-500">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Singapore</span>
                          <span>•</span>
                          <span className="font-bold text-slate-700 dark:text-slate-300">$110k - $150k</span>
                        </div>
                      </div>
                      <button onClick={() => navigate('/jobs')} className="bg-slate-100 dark:bg-white/5 hover:bg-[#0057b7] hover:text-white text-slate-700 dark:text-slate-300 px-5 py-2 rounded-xl font-bold text-sm transition-colors">
                        Apply
                      </button>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                {/* Key Team */}
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-1.5 bg-[#0057b7] rounded-full" />
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">Key Team</h2>
                  </div>
                  <div className="bg-white dark:bg-[#1e293b] rounded-[24px] p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" alt="Julian" className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-white/10" />
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Julian Thorne</h4>
                          <p className="text-xs font-medium text-slate-500">Design Principal</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Sarah" className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-white/10" />
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Sarah Chen</h4>
                          <p className="text-xs font-medium text-slate-500">Head of Sustainability</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150" alt="Marcus" className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-white/10" />
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Marcus Wager</h4>
                          <p className="text-xs font-medium text-slate-500">Chief Technical Officer</p>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => navigate('/connections')} className="w-full py-3 border-2 border-slate-100 dark:border-white/10 hover:border-[#0057b7] dark:hover:border-blue-500 rounded-xl font-bold text-sm text-slate-700 dark:text-slate-300 transition-colors">
                      See All Employees
                    </button>
                  </div>
                </section>

                {/* Location */}
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-1.5 bg-[#0057b7] rounded-full" />
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">Location</h2>
                  </div>
                  <div className="bg-white dark:bg-[#1e293b] rounded-[24px] overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm">
                    <div className="h-40 w-full bg-slate-200 relative">
                       <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map" className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="p-5">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-1">Main Studio (HQ)</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                        12-14 Kingsway Court, Southwark<br />
                        London, SE1 9AL
                      </p>
                    </div>
                  </div>
                </section>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Organization;
