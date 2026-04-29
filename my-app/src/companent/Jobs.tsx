import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import {
  Search, LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Briefcase,
  MapPin, Clock, DollarSign, Filter, ChevronRight, ChevronDown, Star, Zap,
  Building2, Users, BookmarkPlus, X, User, LogOut, Bell, SlidersHorizontal
} from 'lucide-react';
import ThemeLangToggle from './ThemeLangToggle';

const JOB_TYPES = ['FullTime', 'PartTime', 'Contract', 'Internship', 'Freelance'];
const EXP_LEVELS = ['Junior', 'MidLevel', 'Senior', 'Lead', 'Executive'];

const Jobs = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useApp();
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
      const params = new URLSearchParams();
      if (searchTitle) params.set('Title', searchTitle);
      if (searchLocation) params.set('Location', searchLocation);
      if (selectedType) params.set('JobType', selectedType);
      if (selectedExp) params.set('ExperienceLevel', selectedExp);
      params.set('PageNumber', String(page));
      params.set('PageSize', '10');

      const res = await fetch(`${API_URL}/api/Job/paged?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.data?.items?.length > 0) {
          setJobs(data.data.items);
          setTotalPages(data.data.totalPages || 1);
          setTotalCount(data.data.totalCount || data.data.items.length);
        } else {
          setJobs(mockJobs);
          setTotalPages(1);
          setTotalCount(mockJobs.length);
        }
      } else {
        setJobs(mockJobs);
        setTotalPages(1);
        setTotalCount(mockJobs.length);
      }
    } catch {
      setJobs(mockJobs);
      setTotalPages(1);
      setTotalCount(mockJobs.length);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, [page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchJobs();
  };

  const handleApply = async (jobId: number) => {
    setApplying(jobId);
    try {
      const res = await fetch(`${API_URL}/api/JobApplication`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          accept: 'application/json'
        },
        body: JSON.stringify({ jobId, coverLetter: '' })
      });
      if (res.ok) {
        setApplySuccess(jobId);
        setTimeout(() => setApplySuccess(null), 3000);
      }
    } catch {}
    setApplying(null);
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
    if (diff === 0) return 'Today';
    if (diff === 1) return '1 day ago';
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
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">Member</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {[
          { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
          { label: 'Home', icon: HomeIcon, path: '/home' },
          { label: 'Jobs', icon: Briefcase, path: '/jobs', active: true },
          { label: 'Applications', icon: FileText, path: '/applications' },
          { label: 'Messages', icon: MessageSquare, path: '/messages' },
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
        <Briefcase className="w-4 h-4" /> Post a Job
      </button>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar */}
      <header className="h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-10">
          <h1 onClick={() => navigate('/')} className="text-xl font-black text-[#0057b7] dark:text-blue-400 tracking-tight cursor-pointer uppercase">AII JOB</h1>
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-[#0057b7] dark:text-blue-400 transition-colors">Jobs</button>
            <button onClick={() => navigate('/messages')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Messaging</button>
            <button onClick={() => navigate('/connections')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Connections</button>
            <button onClick={() => navigate('/notifications')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Notifications</button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="relative hidden md:flex items-center">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchTitle} onChange={e => setSearchTitle(e.target.value)} placeholder="Search jobs..." className="pl-12 pr-4 py-2.5 bg-slate-100 dark:bg-white/5 border-none rounded-full text-sm w-[250px] focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white outline-none placeholder:text-slate-400" />
          </form>
          <ThemeLangToggle />
          <div className="relative">
            <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-white/10 overflow-hidden hover:border-[#0057b7] transition-all">
              <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=0057b7&color=fff`} alt="Profile" className="w-full h-full object-cover" />
            </button>
            <AnimatePresence>
              {isProfileMenuOpen && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden z-50">
                  <button onClick={() => { setIsProfileMenuOpen(false); navigate('/profile'); }} className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 flex items-center gap-3"><User className="w-4 h-4" /> Profile</button>
                  <button onClick={() => { logout(); navigate('/login'); }} className="w-full px-5 py-3 text-sm font-bold text-left hover:bg-red-50 text-red-600 dark:text-red-400 flex items-center gap-3"><LogOut className="w-4 h-4" /> Logout</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)] max-w-[1500px]">
        <NavSidebar />

        <main className="flex-1 p-6 lg:p-10">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Browse Jobs</h1>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{totalCount.toLocaleString()} opportunities available — find your perfect match</p>
          </div>

          {/* Search + Filter Bar */}
          <form onSubmit={handleSearch} className="bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 shadow-sm p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={searchTitle} onChange={e => setSearchTitle(e.target.value)} placeholder="Job title, keyword..." className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400" />
              </div>
              <div className="relative md:w-52">
                <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={searchLocation} onChange={e => setSearchLocation(e.target.value)} placeholder="Location..." className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400" />
              </div>
              <button type="button" onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-5 py-3 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors whitespace-nowrap">
                <SlidersHorizontal className="w-4 h-4" /> Filters {(selectedType || selectedExp) && <span className="w-2 h-2 rounded-full bg-[#0057b7]" />}
              </button>
              <button type="submit" className="px-8 py-3 bg-[#0057b7] hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors shadow-sm whitespace-nowrap">Search Jobs</button>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="pt-4 flex flex-wrap gap-3 border-t border-slate-100 dark:border-white/5 mt-4">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Type:</span>
                      {JOB_TYPES.map(t => (
                        <button key={t} type="button" onClick={() => setSelectedType(selectedType === t ? '' : t)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors border ${selectedType === t ? 'bg-[#0057b7] text-white border-[#0057b7]' : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-[#0057b7]'}`}>{t}</button>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Level:</span>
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
                  className="bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 shadow-sm p-6 hover:shadow-md hover:border-[#0057b7]/30 transition-all group cursor-pointer"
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
                        onClick={() => handleApply(job.id)}
                        disabled={applying === job.id || applySuccess === job.id}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm ${applySuccess === job.id
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#0057b7] hover:bg-blue-700 text-white'
                        }`}
                      >
                        {applying === job.id ? (
                          <span className="flex items-center gap-2"><div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> Applying...</span>
                        ) : applySuccess === job.id ? '✓ Applied!' : 'Apply Now'}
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
    </div>
  );
};

export default Jobs;
