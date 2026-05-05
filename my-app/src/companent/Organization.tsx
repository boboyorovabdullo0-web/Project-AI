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
  const { t, user, logout, fetchOrganizationById } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  const [organization, setOrganization] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchOrg = async () => {
      try {
        const targetId = parseInt(id || '1'); 
        const data = await fetchOrganizationById(targetId);
        
        if (data) {
          setOrganization(data);
        } else {
          throw new Error('No data');
        }
      } catch (error) {
        console.error('Error fetching organization:', error);
        setOrganization({
            id: id || '1',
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

    fetchOrg();
  }, [id, fetchOrganizationById]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-[#0057b7] border-t-transparent rounded-full" /></div>;
  }

  return (
    <>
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
              <LayoutDashboard className="w-5 h-5" /> {t.dashboard.nav.dashboard}
            </button>
            <button onClick={() => navigate('/home')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <HomeIcon className="w-5 h-5" /> {t.dashboard.nav.home}
            </button>
            <button onClick={() => navigate('/applications')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <FileText className="w-5 h-5" /> {t.dashboard.nav.apps}
            </button>
            <button onClick={() => navigate('/messages')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <MessageSquare className="w-5 h-5" /> {t.dashboard.nav.messages}
            </button>
            <button onClick={() => navigate('/jobs')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
              <Briefcase className="w-5 h-5" /> {t.dashboard.nav.jobs}
            </button>
          </nav>

          <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm">
            {t.jobs.postJob}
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
                   <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{t.org.followers}</p>
                  </div>
                  <div>
                    <p className="text-base font-black text-slate-900 dark:text-white">450+</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{t.org.employees}</p>
                  </div>
                  <div>
                    <p className="text-base font-black text-[#0057b7] dark:text-blue-400">18</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{t.org.openRoles}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
                <button className="flex-1 md:flex-none bg-[#0057b7] hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-sm transition-colors">
                  {t.org.follow}
                </button>
                <button className="flex-1 md:flex-none bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-bold text-sm transition-colors">
                  {t.org.website}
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
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">{t.org.about}</h2>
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
                      <h2 className="text-lg font-black text-slate-900 dark:text-white">{t.org.activeJobs}</h2>
                    </div>
                    <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-[#0057b7] hover:underline">{t.org.viewAllRoles}</button>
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
                        {t.org.apply}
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
                        {t.org.apply}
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
                        {t.org.apply}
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
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">{t.org.keyTeam}</h2>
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
                      {t.org.seeAllEmployees}
                    </button>
                  </div>
                </section>

                {/* Location */}
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-1.5 bg-[#0057b7] rounded-full" />
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">{t.org.location}</h2>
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
    </>
  );
};

export default Organization;
