import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import {
  Search, LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Briefcase,
  UserPlus, UserCheck, UserX, Users, User, LogOut, Mail, ChevronRight, Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeLangToggle from './ThemeLangToggle';

const Connections = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'my' | 'pending' | 'directory'>('my');
  const [myConnections, setMyConnections] = useState<any[]>([]);
  const [pendingConnections, setPendingConnections] = useState<any[]>([]);
  const [directory, setDirectory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [respondingId, setRespondingId] = useState<number | null>(null);
  const [connectingId, setConnectingId] = useState<number | null>(null);

  const API_URL = import.meta.env.VITE_API_URL;

  const mockConnections = [
    { id: 1, addresseeName: 'Sarah Jenkins', addresseeAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Lead Designer @ Apple', connectedAt: '2024-10-01T10:00:00Z', status: 'Accepted' },
    { id: 2, addresseeName: 'Marcus Chen', addresseeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Senior UX @ Meta', connectedAt: '2024-09-15T10:00:00Z', status: 'Accepted' },
    { id: 3, addresseeName: 'Elena Rodriguez', addresseeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Principal Designer @ Netflix', connectedAt: '2024-09-10T10:00:00Z', status: 'Accepted' },
    { id: 4, addresseeName: 'Amara Okafor', addresseeAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Design Lead @ Spotify', connectedAt: '2024-08-20T10:00:00Z', status: 'Accepted' },
  ];

  const mockPending = [
    { id: 5, requesterName: 'Julian Rossi', requesterAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', requesterTitle: 'UI Designer @ Airbnb', requestedAt: '2024-10-20T10:00:00Z' },
    { id: 6, requesterName: 'Priya Sharma', requesterAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=150', requesterTitle: 'Product Manager @ Microsoft', requestedAt: '2024-10-19T14:00:00Z' },
  ];

  const mockDirectory = [
    { id: 10, fullName: 'Alex Turner', avatar: null, title: 'Senior Engineer @ Google', email: 'alex@example.com' },
    { id: 11, fullName: 'Yuki Tanaka', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150', title: 'Data Scientist @ OpenAI', email: 'yuki@example.com' },
    { id: 12, fullName: 'Carlos Mendez', avatar: null, title: 'DevOps Lead @ AWS', email: 'carlos@example.com' },
    { id: 13, fullName: 'Nina Petrov', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150', title: 'Frontend Developer @ Airbnb', email: 'nina@example.com' },
    { id: 14, fullName: 'Omar Hassan', avatar: null, title: 'Product Designer @ Figma', email: 'omar@example.com' },
    { id: 15, fullName: 'Lily Chen', avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150', title: 'UX Researcher @ Apple', email: 'lily@example.com' },
  ];

  useEffect(() => {
    const fetchAll = async () => {
      setIsLoading(true);
      try {
        const [myRes, pendingRes, dirRes] = await Promise.all([
          fetch(`${API_URL}/api/Connection/my`, { headers: { Authorization: `Bearer ${token}`, accept: 'application/json' } }),
          fetch(`${API_URL}/api/Connection/pending`, { headers: { Authorization: `Bearer ${token}`, accept: 'application/json' } }),
          fetch(`${API_URL}/api/User/directory`, { headers: { Authorization: `Bearer ${token}`, accept: 'application/json' } }),
        ]);

        setMyConnections((myRes.ok && (await myRes.json())?.data) || mockConnections);
        setPendingConnections((pendingRes.ok && (await pendingRes.json())?.data) || mockPending);
        setDirectory((dirRes.ok && (await dirRes.json())?.data) || mockDirectory);
      } catch {
        setMyConnections(mockConnections);
        setPendingConnections(mockPending);
        setDirectory(mockDirectory);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAll();
  }, [token]);

  const respondToConnection = async (connId: number, accept: boolean) => {
    setRespondingId(connId);
    try {
      await fetch(`${API_URL}/api/Connection/${connId}/respond`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ status: accept ? 'Accepted' : 'Rejected' })
      });
      setPendingConnections(prev => prev.filter(c => c.id !== connId));
      if (accept) {
        const conn = pendingConnections.find(c => c.id === connId);
        if (conn) setMyConnections(prev => [...prev, { ...conn, addresseeName: conn.requesterName, addresseeAvatar: conn.requesterAvatar, addresseeTitle: conn.requesterTitle }]);
      }
    } catch {}
    setRespondingId(null);
  };

  const sendConnection = async (userId: number) => {
    setConnectingId(userId);
    try {
      await fetch(`${API_URL}/api/Connection/send/${userId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
      });
    } catch {}
    setConnectingId(null);
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });

  const NavSidebar = () => (
    <aside className="hidden lg:flex w-[260px] flex-col bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-white/10 px-6 py-8 shrink-0">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
          <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=0057b7&color=fff`} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">{user?.fullName || 'User'}</h3>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">{myConnections.length} connections</p>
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

  const filtered = (list: any[], key: string) =>
    list.filter(c => (c[key] || '').toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar */}
      <header className="h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-10">
          <h1 onClick={() => navigate('/')} className="text-xl font-black text-[#0057b7] dark:text-blue-400 tracking-tight cursor-pointer uppercase">AII JOB</h1>
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Jobs</button>
            <button onClick={() => navigate('/messages')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Messaging</button>
            <button onClick={() => navigate('/connections')} className="text-sm font-bold text-[#0057b7] dark:text-blue-400 transition-colors">Connections</button>
            <button onClick={() => navigate('/notifications')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Notifications</button>
          </nav>
        </div>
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
      </header>

      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)] max-w-[1500px]">
        <NavSidebar />

        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-[900px] mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">My Network</h1>
                <p className="text-sm font-medium text-slate-500">{myConnections.length} connections · {pendingConnections.length} pending requests</p>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search people..." className="pl-12 pr-4 py-2.5 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400 w-64 shadow-sm" />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-2xl mb-8 w-fit">
              {([['my', 'My Connections', myConnections.length], ['pending', 'Pending', pendingConnections.length], ['directory', 'Discover', directory.length]] as const).map(([tab, label, count]) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === tab ? 'bg-white dark:bg-[#1e293b] text-[#0057b7] shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  {label}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${activeTab === tab ? 'bg-blue-50 dark:bg-blue-900/20 text-[#0057b7]' : 'bg-slate-200 dark:bg-white/10 text-slate-500'}`}>{count}</span>
                </button>
              ))}
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-[#0057b7] border-t-transparent rounded-full" /></div>
            ) : (
              <>
                {/* My Connections */}
                {activeTab === 'my' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filtered(myConnections, 'addresseeName').map((conn, idx) => (
                      <motion.div key={conn.id || idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 p-5 shadow-sm hover:shadow-md hover:border-[#0057b7]/30 transition-all">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
                            <img src={conn.addresseeAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(conn.addresseeName || 'U')}&background=0057b7&color=fff`} alt={conn.addresseeName} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">{conn.addresseeName}</h4>
                            <p className="text-xs font-medium text-slate-500 truncate mt-0.5">{conn.addresseeTitle || 'Professional'}</p>
                            <p className="text-[10px] font-medium text-slate-400 mt-2 flex items-center gap-1"><Clock className="w-3 h-3" /> Connected {formatDate(conn.connectedAt)}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <button onClick={() => navigate('/messages')} className="flex-1 py-2 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-[#0057b7] hover:text-[#0057b7] transition-colors flex items-center justify-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> Message</button>
                          <button className="flex-1 py-2 bg-slate-50 dark:bg-white/5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5"><User className="w-3.5 h-3.5" /> View Profile</button>
                        </div>
                      </motion.div>
                    ))}
                    {filtered(myConnections, 'addresseeName').length === 0 && (
                      <div className="col-span-2 text-center py-16 text-slate-400">
                        <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p className="font-bold">No connections found</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Pending */}
                {activeTab === 'pending' && (
                  <div className="space-y-4">
                    {pendingConnections.length === 0 ? (
                      <div className="text-center py-16 text-slate-400">
                        <UserCheck className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p className="font-bold">No pending requests</p>
                        <p className="text-sm mt-1">All caught up!</p>
                      </div>
                    ) : pendingConnections.map((req, idx) => (
                      <motion.div key={req.id || idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 p-5 shadow-sm flex flex-col md:flex-row md:items-center gap-4">
                        <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
                          <img src={req.requesterAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(req.requesterName || 'U')}&background=0057b7&color=fff`} alt={req.requesterName} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-slate-900 dark:text-white">{req.requesterName}</h4>
                          <p className="text-xs font-medium text-slate-500 mt-0.5">{req.requesterTitle || 'Professional'}</p>
                          <p className="text-[10px] font-medium text-slate-400 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" /> Requested {formatDate(req.requestedAt)}</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button
                            onClick={() => respondToConnection(req.id, true)}
                            disabled={respondingId === req.id}
                            className="px-5 py-2 bg-[#0057b7] hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center gap-2 disabled:opacity-60"
                          >
                            <UserCheck className="w-4 h-4" /> Accept
                          </button>
                          <button
                            onClick={() => respondToConnection(req.id, false)}
                            disabled={respondingId === req.id}
                            className="px-5 py-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 rounded-xl text-sm font-bold transition-colors flex items-center gap-2 disabled:opacity-60"
                          >
                            <UserX className="w-4 h-4" /> Decline
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Discover */}
                {activeTab === 'directory' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered(directory, 'fullName').map((member, idx) => (
                      <motion.div key={member.id || idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 p-6 shadow-sm hover:shadow-md hover:border-[#0057b7]/30 transition-all text-center">
                        <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 mx-auto mb-3">
                          <img src={member.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.fullName || 'U')}&background=0057b7&color=fff`} alt={member.fullName} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{member.fullName}</h4>
                        <p className="text-xs font-medium text-slate-500 mt-0.5 line-clamp-2 mb-4">{member.title || 'Professional'}</p>
                        <button
                          onClick={() => sendConnection(member.id)}
                          disabled={connectingId === member.id}
                          className="w-full py-2 bg-blue-50 dark:bg-blue-900/20 hover:bg-[#0057b7] hover:text-white text-[#0057b7] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 disabled:opacity-60"
                        >
                          {connectingId === member.id ? (
                            <span className="flex items-center gap-1.5"><div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" /> Sending...</span>
                          ) : <><UserPlus className="w-3.5 h-3.5" /> Connect</>}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Connections;
