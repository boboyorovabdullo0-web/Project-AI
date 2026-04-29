import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import {
  LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Briefcase,
  Bell, CheckCheck, Briefcase as BriefcaseIcon, UserPlus, Heart, MessageCircle,
  Star, Zap, User, LogOut, Filter, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type NotifType = 'connection' | 'job' | 'application' | 'like' | 'comment' | 'ai' | 'system';

const iconMap: Record<NotifType, { icon: any; bg: string; color: string }> = {
  connection: { icon: UserPlus, bg: 'bg-blue-50 dark:bg-blue-900/20', color: 'text-[#0057b7]' },
  job: { icon: BriefcaseIcon, bg: 'bg-emerald-50 dark:bg-emerald-900/20', color: 'text-emerald-600' },
  application: { icon: FileText, bg: 'bg-purple-50 dark:bg-purple-900/20', color: 'text-purple-600' },
  like: { icon: Heart, bg: 'bg-red-50 dark:bg-red-900/20', color: 'text-red-500' },
  comment: { icon: MessageCircle, bg: 'bg-orange-50 dark:bg-orange-900/20', color: 'text-orange-600' },
  ai: { icon: Zap, bg: 'bg-amber-50 dark:bg-amber-900/20', color: 'text-amber-500' },
  system: { icon: Bell, bg: 'bg-slate-50 dark:bg-white/5', color: 'text-slate-500' },
};

const Notifications = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [markingAll, setMarkingAll] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;

  const mockNotifications = [
    { id: 1, type: 'connection', title: 'New Connection Request', message: 'Julian Rossi wants to connect with you.', createdAt: '2024-10-20T10:00:00Z', isRead: false, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' },
    { id: 2, type: 'application', title: 'Application Status Updated', message: 'Your application for Senior Product Designer at Google has been moved to Interview stage.', createdAt: '2024-10-20T09:30:00Z', isRead: false, avatar: null },
    { id: 3, type: 'job', title: 'New Job Match', message: 'We found a new job that matches your profile: UX Lead at Apple (94% match).', createdAt: '2024-10-19T15:00:00Z', isRead: false, avatar: null },
    { id: 4, type: 'like', title: 'Post Liked', message: 'Sarah Jenkins and 12 others liked your post about design systems.', createdAt: '2024-10-19T12:00:00Z', isRead: true, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
    { id: 5, type: 'ai', title: 'AI Insight Ready', message: 'Your CV analysis is complete. You have a 89% match with the Senior UX Designer role.', createdAt: '2024-10-18T10:00:00Z', isRead: true, avatar: null },
    { id: 6, type: 'comment', title: 'New Comment', message: 'Marcus Chen commented on your post: "Great insights on component architecture!"', createdAt: '2024-10-18T08:00:00Z', isRead: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
    { id: 7, type: 'connection', title: 'Connection Accepted', message: 'Elena Rodriguez accepted your connection request.', createdAt: '2024-10-17T14:00:00Z', isRead: true, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' },
    { id: 8, type: 'system', title: 'Profile Reminder', message: 'Complete your profile to get 3x more recruiter views. Add your skills and experience.', createdAt: '2024-10-16T10:00:00Z', isRead: true, avatar: null },
    { id: 9, type: 'application', title: 'New Applicant', message: 'You have 5 new applicants for the Frontend Developer role at your organization.', createdAt: '2024-10-15T11:00:00Z', isRead: true, avatar: null },
    { id: 10, type: 'job', title: 'Job Saved Expiring', message: 'The Product Design Lead role you saved at Meta closes in 2 days. Apply now!', createdAt: '2024-10-14T09:00:00Z', isRead: true, avatar: null },
  ];

  useEffect(() => {
    const fetchNotifs = async () => {
      setIsLoading(true);
      try {
        const userId = (user as any)?.id;
        if (!userId) throw new Error('No user id');
        const res = await fetch(`${API_URL}/api/Notification/by-user/${userId}`, {
          headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
        });
        if (res.ok) {
          const data = await res.json();
          setNotifications(data?.data?.length > 0 ? data.data : mockNotifications);
        } else {
          setNotifications(mockNotifications);
        }
      } catch {
        setNotifications(mockNotifications);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNotifs();
  }, [token, user]);

  const markAsRead = async (id: number) => {
    try {
      await fetch(`${API_URL}/api/Notification/${id}/read`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
      });
    } catch {}
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllRead = async () => {
    setMarkingAll(true);
    const unread = notifications.filter(n => !n.isRead);
    await Promise.all(unread.map(n => markAsRead(n.id)));
    setMarkingAll(false);
  };

  const filters = ['All', 'Unread', 'Jobs', 'Applications', 'Connections', 'Social'];
  const filterMap: Record<string, NotifType[]> = {
    Jobs: ['job'],
    Applications: ['application'],
    Connections: ['connection'],
    Social: ['like', 'comment'],
  };

  const filtered = notifications.filter(n => {
    if (activeFilter === 'Unread') return !n.isRead;
    if (filterMap[activeFilter]) return filterMap[activeFilter].includes(n.type);
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    const diff = Date.now() - d.getTime();
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const NavSidebar = () => (
    <aside className="hidden lg:flex w-[260px] flex-col bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-white/10 px-6 py-8 shrink-0">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
          <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=0057b7&color=fff`} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">{user?.fullName || 'User'}</h3>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">Member</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        {[
          { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
          { label: 'Home', icon: HomeIcon, path: '/home' },
          { label: 'Jobs', icon: Briefcase, path: '/jobs' },
          { label: 'Applications', icon: FileText, path: '/applications' },
          { label: 'Messages', icon: MessageSquare, path: '/messages' },
        ].map(({ label, icon: Icon, path }) => (
          <button key={label} onClick={() => navigate(path)} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
            <Icon className="w-5 h-5" /> {label}
          </button>
        ))}
      </nav>
      <button onClick={() => navigate('/jobs')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm">Post a Job</button>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar */}
      <header className="h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-10">
          <h1 onClick={() => navigate('/')} className="text-xl font-black text-[#0057b7] dark:text-blue-400 tracking-tight cursor-pointer uppercase">AII JOB</h1>
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Jobs</button>
            <button onClick={() => navigate('/messages')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Messaging</button>
            <button onClick={() => navigate('/connections')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Connections</button>
            <button onClick={() => navigate('/notifications')} className="text-sm font-bold text-[#0057b7] dark:text-blue-400 transition-colors flex items-center gap-1.5">
              Notifications
              {unreadCount > 0 && <span className="w-5 h-5 bg-[#0057b7] dark:bg-blue-500 text-white text-[10px] font-black rounded-full flex items-center justify-center">{unreadCount}</span>}
            </button>
          </nav>
        </div>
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
      </header>

      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)] max-w-[1500px]">
        <NavSidebar />

        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-[800px] mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white">Notifications</h1>
                {unreadCount > 0 && <p className="text-sm font-medium text-slate-500 mt-1">{unreadCount} unread notifications</p>}
              </div>
              {unreadCount > 0 && (
                <button onClick={markAllRead} disabled={markingAll} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:border-[#0057b7] hover:text-[#0057b7] transition-all shadow-sm disabled:opacity-60">
                  {markingAll ? <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <CheckCheck className="w-3.5 h-3.5" />}
                  Mark all read
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 flex-wrap mb-6">
              {filters.map(f => (
                <button key={f} onClick={() => setActiveFilter(f)} className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${activeFilter === f ? 'bg-[#0057b7] text-white border-[#0057b7] shadow-sm' : 'bg-white dark:bg-[#1e293b] border-slate-200 dark:border-white/10 text-slate-500 hover:border-[#0057b7] hover:text-[#0057b7]'}`}>{f}</button>
              ))}
            </div>

            {/* Notifications */}
            {isLoading ? (
              <div className="flex items-center justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-[#0057b7] border-t-transparent rounded-full" /></div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <Bell className="w-14 h-14 mx-auto mb-4 text-slate-200 dark:text-white/10" />
                <h3 className="font-bold text-slate-500 mb-1">All clear!</h3>
                <p className="text-sm text-slate-400">No notifications here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((notif, idx) => {
                  const typeInfo = iconMap[notif.type as NotifType] || iconMap.system;
                  const Icon = typeInfo.icon;
                  return (
                    <motion.div
                      key={notif.id || idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      onClick={() => !notif.isRead && markAsRead(notif.id)}
                      className={`bg-white dark:bg-[#1e293b] rounded-[20px] border p-5 shadow-sm cursor-pointer transition-all hover:shadow-md ${notif.isRead ? 'border-slate-200 dark:border-white/10' : 'border-[#0057b7]/30 dark:border-blue-500/30 shadow-blue-50 dark:shadow-none'}`}
                    >
                      <div className="flex items-start gap-4">
                        {/* Icon or Avatar */}
                        <div className={`w-11 h-11 rounded-2xl ${typeInfo.bg} flex items-center justify-center shrink-0`}>
                          {notif.avatar ? (
                            <img src={notif.avatar} alt="" className="w-full h-full object-cover rounded-2xl" />
                          ) : (
                            <Icon className={`w-5 h-5 ${typeInfo.color}`} />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className={`text-sm font-bold mb-0.5 ${notif.isRead ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-white'}`}>{notif.title}</h4>
                              <p className="text-sm font-medium text-slate-500 leading-relaxed">{notif.message}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">{formatTime(notif.createdAt)}</span>
                              {!notif.isRead && <div className="w-2.5 h-2.5 rounded-full bg-[#0057b7] shrink-0" />}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Notifications;
