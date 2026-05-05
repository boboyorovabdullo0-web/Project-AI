import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import {
  Search, LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Briefcase,
  MapPin, Clock, DollarSign, Filter, ChevronRight, ChevronDown, Star, Zap,
  Building2, Users, BookmarkPlus, X, User, LogOut, Bell, SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeLangToggle from './ThemeLangToggle';

const JOB_TYPES = ['FullTime', 'PartTime', 'Contract', 'Internship', 'Freelance'];
const EXP_LEVELS = ['Junior', 'MidLevel', 'Senior', 'Lead', 'Executive'];

const Jobs = () => {
  const navigate = useNavigate();
  const { t, user, token, logout, fetchJobsPaged, applyToJob, fetchApplicationsByUser } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedExp, setSelectedExp] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [applying, setApplying] = useState<number | null>(null);
  const [applySuccess, setApplySuccess] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [applicants, setApplicants] = useState<any[]>([]);
  const [isLoadingApplicants, setIsLoadingApplicants] = useState(false);
  const [appliedJobIds, setAppliedJobIds] = useState<Set<number>>(new Set());

  const API_URL = import.meta.env.VITE_API_URL;

  const mockJobs = [
    { id: 1, title: 'Senior Product Designer', organizationName: 'Google LLC', location: 'Mountain View, CA', jobType: 'FullTime', experienceLevel: 'Senior', salaryMin: 120000, salaryMax: 180000, description: 'Design the future of Google products. We need a talented product designer with 5+ years of experience.', categoryName: 'Design', createdAt: '2024-10-20T10:00:00Z', matchScore: 94 },
    { id: 2, title: 'Full Stack Engineer', organizationName: 'Meta', location: 'Menlo Park, CA', jobType: 'FullTime', experienceLevel: 'MidLevel', salaryMin: 140000, salaryMax: 200000, description: 'Build world-class applications used by billions. Work across our React and Python stack.', categoryName: 'Engineering', createdAt: '2024-10-18T10:00:00Z', matchScore: 88 },
    { id: 3, title: 'UX Researcher', organizationName: 'Apple Inc.', location: 'Cupertino, CA', jobType: 'FullTime', experienceLevel: 'MidLevel', salaryMin: 110000, salaryMax: 155000, description: 'Conduct research to improve our flagship products used by millions worldwide.', categoryName: 'Research', createdAt: '2024-10-17T10:00:00Z', matchScore: 79 },
    { id: 4, title: 'Frontend Developer', organizationName: 'Spotify', location: 'Remote', jobType: 'FullTime', experienceLevel: 'Junior', salaryMin: 80000, salaryMax: 120000, description: 'Build beautiful UI components for Spotify Web and Desktop clients using React.', categoryName: 'Engineering', createdAt: '2024-10-15T10:00:00Z', matchScore: 85 },
    { id: 5, title: 'Data Scientist', organizationName: 'Netflix', location: 'Los Gatos, CA', jobType: 'FullTime', experienceLevel: 'Senior', salaryMin: 150000, salaryMax: 220000, description: 'Drive content recommendations and personalization using ML models and big data.', categoryName: 'Data', createdAt: '2024-10-14T10:00:00Z', matchScore: 72 },
    { id: 6, title: 'DevOps Engineer', organizationName: 'AWS', location: 'Seattle, WA', jobType: 'Contract', experienceLevel: 'MidLevel', salaryMin: 130000, salaryMax: 175000, description: 'Manage and scale our cloud infrastructure. Experience with Kubernetes and Terraform required.', categoryName: 'Engineering', createdAt: '2024-10-12T10:00:00Z', matchScore: 68 },
  ];

  const fetchJobs = async () => {
    setIsLoading(true);
    try {
      const params: any = {
        pageNumber: page,
        pageSize: 10,
        title: searchTitle || '',
        location: searchLocation || ''
      };
      if (selectedType) params.jobType = selectedType;
      if (selectedExp) params.experienceLevel = selectedExp;

      const data = await fetchJobsPaged(params);
      
      if (data?.items?.length > 0) {
        setJobs(data.items);
        setTotalPages(data.totalPages || 1);
        setTotalCount(data.totalCount || data.items.length);
      } else {
        setJobs(mockJobs);
        setTotalPages(1);
        setTotalCount(mockJobs.length);
      }
    } catch (error) {
      console.error('Fetch jobs error:', error);
      setJobs(mockJobs);
      setTotalPages(1);
      setTotalCount(mockJobs.length);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAppliedJobs = async () => {
    if (!user?.id) return;
    try {
      const apps = await fetchApplicationsByUser(user.id);
      if (Array.isArray(apps)) {
        const ids = new Set(apps.map((a: any) => Number(a.jobId)));
        setAppliedJobIds(ids);
      }
    } catch (err) {
      console.error('Fetch applied jobs error:', err);
    }
  };

  useEffect(() => { 
    fetchJobs(); 
    fetchAppliedJobs();
  }, [page, user?.id]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchJobs();
  };

  const handleApply = async (e: React.MouseEvent, jobId: any) => {
    e.stopPropagation();
    const nid = Number(jobId);
    if (!nid || applying === nid || appliedJobIds.has(nid)) return;
    
    setApplying(nid);
    try {
      await applyToJob(nid, '');
      setApplySuccess(nid);
      setAppliedJobIds(prev => new Set([...prev, nid]));
      setTimeout(() => setApplySuccess(null), 3000);
    } catch (error: any) {
      console.error('Apply error:', error);
      const errorStr = error.message?.toLowerCase() || '';
      if (errorStr.includes('409') || errorStr.includes('already applied')) {
        // If the server says we already applied, just update the UI state silently
        setAppliedJobIds(prev => new Set([...prev, nid]));
        setApplySuccess(nid);
        setTimeout(() => setApplySuccess(null), 3000);
      } else {
        alert(error.message || "Failed to apply");
      }
    } finally {
      setApplying(null);
    }
  };

  const handleJobClick = async (job: any) => {
    setSelectedJob(job);
    setIsLoadingApplicants(true);
    try {
      const data = await fetchApplicationsByJob(job.id);
      if (data && data.length > 0) {
        setApplicants(data);
      } else {
        // Fallback to mock candidates for demonstration
        setApplicants([
          { id: 101, name: 'Sarah Jenkins', role: 'Product Designer', matchScore: 96, status: 'Interviewing', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
          { id: 102, name: 'Marcus Chen', role: 'UX Engineer', matchScore: 82, status: 'New', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
          { id: 103, name: 'Elena Rodriguez', role: 'UI Architect', matchScore: 94, status: 'Offered', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' }
        ]);
      }
    } catch (error) {
      console.error('Fetch applicants error:', error);
      setApplicants([]);
    } finally {
      setIsLoadingApplicants(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'FullTime': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
      case 'PartTime': return 'bg-purple-50 text-purple-600 border border-purple-100';
      case 'Contract': return 'bg-orange-50 text-orange-600 border border-orange-100';
      case 'Internship': return 'bg-blue-50 text-blue-600 border border-blue-100';
      case 'Freelance': return 'bg-pink-50 text-pink-600 border border-pink-100';
      default: return 'bg-slate-50 text-slate-600 border border-slate-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-500';
    if (score >= 75) return 'text-blue-500';
    return 'text-slate-400';
  };

  const formatSalary = (min: number, max: number) => {
    const fmt = (n: number) => n >= 1000 ? `$${Math.round(n / 1000)}k` : `$${n}`;
    return `${fmt(min)} – ${fmt(max)}`;
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const diff = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (diff === 0) return t.dashboard.feed.justNow || 'Just now';
    if (diff === 1) return t.messages.yesterday || 'Yesterday';
    return `${diff} days ago`;
  };

  const NavSidebar = () => (
    <aside className="w-full lg:w-[260px] flex flex-col bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-white/10 px-6 py-8 shrink-0">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
          <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=0057b7&color=fff`} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">{user?.fullName || 'User'}</h3>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">{t.messages.member}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {[
          { label: t.dashboard.nav.dashboard, icon: LayoutDashboard, path: '/dashboard' },
          { label: t.dashboard.nav.home, icon: HomeIcon, path: '/home' },
          { label: t.dashboard.nav.jobs, icon: Briefcase, path: '/jobs', active: true },
          { label: t.dashboard.nav.apps, icon: FileText, path: '/applications' },
          { label: t.dashboard.nav.messages, icon: MessageSquare, path: '/messages' },
        ].map(({ label, icon: Icon, path, active }) => (
          <button
            key={label}
            onClick={() => navigate(path)}
            className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-sm transition-all ${active
              ? 'bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`}
          >
            <Icon className="w-5 h-5" /> {label}
          </button>
        ))}
      </nav>

      <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm flex items-center justify-center gap-2">
        <Briefcase className="w-4 h-4" /> {t.jobs.postJob}
      </button>
    </aside>
  );

  return (
    <>
      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)] max-w-[1500px]">
        <NavSidebar />

        <main className="flex-1 p-6 lg:p-10">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">{t.jobs.title}</h1>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{totalCount.toLocaleString()} {t.jobs.subtitle}</p>
          </div>

          {/* Search + Filter Bar */}
          <form onSubmit={handleSearch} className="bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 shadow-sm p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={searchTitle} onChange={e => setSearchTitle(e.target.value)} placeholder={t.jobs.searchPlaceholder} className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400" />
              </div>
              <div className="relative md:w-52">
                <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={searchLocation} onChange={e => setSearchLocation(e.target.value)} placeholder={t.jobs.locationPlaceholder} className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400" />
              </div>
              <button type="button" onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-5 py-3 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors whitespace-nowrap">
                <SlidersHorizontal className="w-4 h-4" /> {t.jobs.filter} {(selectedType || selectedExp) && <span className="w-2 h-2 rounded-full bg-[#0057b7]" />}
              </button>
              <button type="submit" className="px-8 py-3 bg-[#0057b7] hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors shadow-sm whitespace-nowrap">{t.dashboard.sidebar.trending.title || 'Search Jobs'}</button>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="pt-4 flex flex-wrap gap-3 border-t border-slate-100 dark:border-white/5 mt-4">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.jobs.type}:</span>
                      {JOB_TYPES.map(t => (
                        <button key={t} type="button" onClick={() => setSelectedType(selectedType === t ? '' : t)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors border ${selectedType === t ? 'bg-[#0057b7] text-white border-[#0057b7]' : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-[#0057b7]'}`}>{t}</button>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.jobs.level}:</span>
                      {EXP_LEVELS.map(l => (
                        <button key={l} type="button" onClick={() => setSelectedExp(selectedExp === l ? '' : l)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors border ${selectedExp === l ? 'bg-[#0057b7] text-white border-[#0057b7]' : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-[#0057b7]'}`}>{l}</button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* Job Cards */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin w-8 h-8 border-4 border-[#0057b7] border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job, idx) => (
                <motion.div
                  key={job.id || idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleJobClick(job)}
                  className={`bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 shadow-sm p-6 hover:shadow-md hover:border-[#0057b7]/30 transition-all group cursor-pointer ${selectedJob?.id === job.id ? 'ring-2 ring-[#0057b7]' : ''}`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-5 flex-1">
                      {/* Company Logo */}
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                        <span className="text-xl font-black text-[#0057b7]">{(job.organizationName || job.organization?.name || 'J').charAt(0)}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors leading-tight">{job.title}</h3>
                          {job.matchScore && (
                            <div className={`flex items-center gap-1 text-xs font-black shrink-0 ${getScoreColor(job.matchScore)}`}>
                              <Zap className="w-3 h-3" /> {job.matchScore}% match
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-sm text-slate-500 dark:text-slate-400 font-medium">
                          <span className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" />{job.organizationName || job.organization?.name || 'Company'}</span>
                          {job.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{job.location}</span>}
                          {(job.salaryMin || job.salaryMax) && <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300"><DollarSign className="w-3.5 h-3.5" />{formatSalary(job.salaryMin, job.salaryMax)}</span>}
                          {job.createdAt && <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{formatDate(job.createdAt)}</span>}
                        </div>

                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-2">{job.description}</p>

                        <div className="flex flex-wrap gap-2 mt-3">
                          {job.jobType && <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getTypeColor(job.jobType)}`}>{job.jobType}</span>}
                          {job.experienceLevel && <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-50 dark:bg-white/5 text-slate-500 border border-slate-200 dark:border-white/10">{job.experienceLevel}</span>}
                          {job.categoryName && <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] border border-blue-100 dark:border-blue-500/20">{job.categoryName}</span>}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0 md:flex-col md:items-end">
                      <button
                        onClick={(e) => handleApply(e, job.id)}
                        disabled={applying === job.id || appliedJobIds.has(job.id)}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm ${appliedJobIds.has(job.id)
                          ? 'bg-emerald-500 text-white cursor-default'
                          : 'bg-[#0057b7] hover:bg-blue-700 text-white'
                        }`}
                      >
                        {applying === job.id ? (
                          <span className="flex items-center gap-2"><div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> ...</span>
                        ) : appliedJobIds.has(job.id) ? (
                          <span className="flex items-center gap-2">✓ {t.jobs.applied}</span>
                        ) : t.jobs.apply}
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-[#0057b7] text-slate-400 hover:text-[#0057b7] transition-all">
                        <BookmarkPlus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Job Details / Applicants Modal */}
          <AnimatePresence>
            {selectedJob && (
              <div className="fixed inset-0 z-[60] flex items-center justify-end">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedJob(null)}
                  className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                />
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="relative w-full max-w-md h-full bg-white dark:bg-[#0f172a] shadow-2xl flex flex-col"
                >
                  <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                    <h2 className="text-xl font-black text-slate-900 dark:text-white">{t.apps.actions || 'Job Insights'}</h2>
                    <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full text-slate-400">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6">
                    <div className="mb-8">
                      <h3 className="text-lg font-black text-[#0057b7] mb-1">{selectedJob.title}</h3>
                      <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4">{selectedJob.organizationName || 'Company'}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getTypeColor(selectedJob.jobType)}`}>{selectedJob.jobType}</span>
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-100 dark:bg-white/5 text-slate-500 border border-slate-200 dark:border-white/10">{selectedJob.experienceLevel}</span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Users className="w-4 h-4" /> {t.org.followers || 'People Interested'}
                      </h4>
                      
                      {isLoadingApplicants ? (
                        <div className="flex justify-center py-8">
                          <div className="animate-spin w-6 h-6 border-2 border-[#0057b7] border-t-transparent rounded-full" />
                        </div>
                      ) : applicants.length > 0 ? (
                        <div className="space-y-4">
                          {applicants.map((app) => {
                            const name = app.user?.fullName || app.user?.full_name || app.name || app.fullName || 'Applicant';
                            const avatar = app.user?.avatarUrl || app.user?.avatar || app.avatar || null;
                            const role = app.user?.headline || app.role || 'Candidate';
                            const status = app.status || 'Applied';
                            return (
                              <div key={app.id} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                                <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
                                  <img src={avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0057b7&color=fff`} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h5 className="text-sm font-bold text-slate-900 dark:text-white truncate">{name}</h5>
                                  <p className="text-xs font-medium text-slate-500 truncate">{role}</p>
                                </div>
                                <span className={`text-[10px] font-black px-2 py-1 rounded-full shrink-0 ${
                                  status === 'Offered' ? 'bg-emerald-50 text-emerald-600' :
                                  status === 'Interviewing' ? 'bg-blue-50 text-blue-600' :
                                  status === 'Rejected' ? 'bg-red-50 text-red-500' :
                                  'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                                }`}>{status}</span>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-sm font-medium text-slate-400 text-center">{t.apps.noApps || 'No applicants yet. Be the first!'}</p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleApply(e, selectedJob.id)}
                      disabled={applying === selectedJob.id || appliedJobIds.has(selectedJob.id)}
                      className={`w-full py-4 rounded-2xl font-black shadow-md transition-all mt-4 flex items-center justify-center gap-2 ${
                        appliedJobIds.has(selectedJob.id)
                          ? 'bg-emerald-500 text-white cursor-default'
                          : 'bg-[#0057b7] hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20'
                      }`}
                    >
                      {applying === selectedJob.id ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          {t.jobs.applying}
                        </>
                      ) : appliedJobIds.has(selectedJob.id) ? (
                        <>
                          <Zap className="w-4 h-4" />
                          {t.jobs.applied}
                        </>
                      ) : (
                        `${t.jobs.apply} Position`
                      )}
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 text-slate-400 hover:text-[#0057b7] hover:border-[#0057b7] transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                <ChevronRight className="w-4 h-4 rotate-180" />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} className={`w-9 h-9 flex items-center justify-center rounded-xl font-bold text-sm transition-all ${page === p ? 'bg-[#0057b7] text-white shadow-sm' : 'bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 text-slate-500 hover:border-[#0057b7] hover:text-[#0057b7]'}`}>{p}</button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 text-slate-400 hover:text-[#0057b7] hover:border-[#0057b7] transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default Jobs;
