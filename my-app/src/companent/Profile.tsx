import React, { useState, useEffect } from 'react';
import { 
  MapPin, Link as LinkIcon, Calendar, Edit3, 
  Settings, Grid, Bookmark, MessageSquare, 
  Users, Award, Briefcase, ChevronRight,
  ArrowLeft, Brain, Plus, Mail, Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';

const Profile = () => {
  const navigate = useNavigate();
  const { theme, t, user } = useApp();
  const [activeTab, setActiveTab] = useState('posts');

  const profileData = {
    name: "idiboy77",
    handle: "@idiboy77",
    title: "Senior UI Architect",
    location: "Dushanbe, Tajikistan",
    joined: "Joined April 2024",
    bio: "Architecting the future of human-AI collaboration. Passionate about design systems, high-performance web applications, and Tajik technology ecosystem.",
    stats: [
      { label: "Posts", count: "128" },
      { label: "Following", count: "450" },
      { label: "Followers", count: "1.2K" }
    ],
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "UI/UX Design", "System Architecture"],
    experience: [
      { role: "Senior UI Architect", company: "Architectural Ledger", period: "2023 - Present" },
      { role: "Lead Frontend Developer", company: "NeoDesign Systems", period: "2021 - 2023" }
    ]
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-[#020617] text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Header / Cover Section */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0057b7] via-[#004182] to-[#002d5a]">
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
        
        <button 
          onClick={() => navigate('/dashboard')}
          className="absolute top-6 left-6 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-all z-10"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="absolute bottom-6 right-6 flex gap-3">
          <button className="px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white text-xs font-black uppercase tracking-widest hover:bg-white/20 transition-all">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="relative -mt-24 mb-8">
          <div className="flex flex-col md:flex-row md:items-end gap-6">
            {/* Avatar */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-40 h-40 rounded-3xl border-8 border-white dark:border-[#020617] shadow-2xl overflow-hidden relative group"
            >
              <img src="/user_avatar.jpg" alt="Profile" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Edit3 className="text-white w-6 h-6" />
              </div>
            </motion.div>

            <div className="flex-1 pb-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black tracking-tight mb-1">{profileData.name}</h1>
                  <p className="text-[#0057b7] dark:text-blue-400 font-bold text-sm uppercase tracking-widest">{profileData.title}</p>
                </div>
                <div className="flex gap-4">
                  <div className="text-center px-6 border-r border-slate-200 dark:border-white/10">
                    <p className="text-xl font-black">1.2K</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Followers</p>
                  </div>
                  <div className="text-center px-6">
                    <p className="text-xl font-black">450</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Following</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-10 pb-20">
          {/* Left Column - Info */}
          <aside className="space-y-8">
            <div className="bg-white dark:bg-[#0f172a] rounded-3xl p-8 border border-slate-100 dark:border-white/5 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">About Me</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-medium mb-8">
                {profileData.bio}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-bold">{profileData.location}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-bold">{profileData.joined}</span>
                </div>
                <div className="flex items-center gap-3 text-[#0057b7] dark:text-blue-400">
                  <LinkIcon className="w-4 h-4" />
                  <span className="text-xs font-bold">architectural-ledger.com</span>
                </div>
              </div>

              <div className="flex gap-4 mt-8 pt-8 border-t border-slate-50 dark:border-white/5">
                <button className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center hover:bg-[#0057b7] hover:text-white transition-all"><Globe className="w-4 h-4" /></button>
                <button className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center hover:bg-[#0057b7] hover:text-white transition-all"><LinkIcon className="w-4 h-4" /></button>
                <button className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center hover:bg-[#0057b7] hover:text-white transition-all"><Mail className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a] rounded-3xl p-8 border border-slate-100 dark:border-white/5 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Core Skills</h3>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map(skill => (
                  <span key={skill} className="px-4 py-2 bg-[#f0f7ff] dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400 rounded-xl text-[10px] font-black uppercase tracking-wider border border-blue-100/50 dark:border-blue-900/30">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Column - Tabs / Content */}
          <main>
            <div className="flex gap-10 border-b border-slate-200 dark:border-white/10 mb-8">
              {[
                { id: 'posts', label: 'Feed', icon: Grid },
                { id: 'media', label: 'Media', icon: Bookmark },
                { id: 'experience', label: 'Experience', icon: Briefcase }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === tab.id ? 'text-[#0057b7] dark:text-blue-400' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  {activeTab === tab.id && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-[#0057b7] dark:bg-blue-500 rounded-full" />}
                </button>
              ))}
            </div>

            <div className="space-y-6">
               {activeTab === 'posts' && (
                 <div className="space-y-6">
                    <div className="p-8 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-100 dark:border-white/5 shadow-sm text-center">
                       <MessageSquare className="w-12 h-12 text-slate-200 dark:text-white/5 mx-auto mb-4" />
                       <h4 className="font-bold text-slate-900 dark:text-white">Your Feed is Empty</h4>
                       <p className="text-xs text-slate-400 mt-2">Start sharing your architectural insights today.</p>
                       <button onClick={() => navigate('/dashboard')} className="mt-6 px-8 py-3 bg-[#0057b7] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">Create First Post</button>
                    </div>
                 </div>
               )}
               
               {activeTab === 'experience' && (
                 <div className="space-y-6">
                    {profileData.experience.map((exp, idx) => (
                      <div key={idx} className="p-6 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-100 dark:border-white/5 shadow-sm flex items-start gap-5">
                         <div className="w-12 h-12 bg-slate-50 dark:bg-white/5 rounded-2xl flex items-center justify-center shrink-0">
                            <Briefcase className="w-6 h-6 text-[#0057b7] dark:text-blue-400" />
                         </div>
                         <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                            <p className="text-sm text-slate-500 font-medium">{exp.company}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">{exp.period}</p>
                         </div>
                      </div>
                    ))}
                 </div>
               )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Profile;
