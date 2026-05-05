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
  const { t, user, logout, fetchMyConnections, fetchPendingConnections, respondToConnection: apiRespond, sendConnectionRequest, fetchUserDirectory } = useApp();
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
    { id: 1001, addresseeId: 1001, addresseeName: 'Sarah Jenkins', addresseeAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Lead Designer @ Apple', connectedAt: '2024-10-01T10:00:00Z', status: 'Accepted' },
    { id: 1002, addresseeId: 1002, addresseeName: 'Marcus Chen', addresseeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Senior UX @ Meta', connectedAt: '2024-09-15T10:00:00Z', status: 'Accepted' },
    { id: 1003, addresseeId: 1003, addresseeName: 'Elena Rodriguez', addresseeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Principal Designer @ Netflix', connectedAt: '2024-09-10T10:00:00Z', status: 'Accepted' },
    { id: 1004, addresseeId: 1004, addresseeName: 'Amara Okafor', addresseeAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=150', addresseeTitle: 'Design Lead @ Spotify', connectedAt: '2024-08-20T10:00:00Z', status: 'Accepted' },
  ];

  const mockPending = [
    { id: 1005, requesterId: 1005, requesterName: 'Julian Rossi', requesterAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', requesterTitle: 'UI Designer @ Airbnb', requestedAt: '2024-10-20T10:00:00Z' },
    { id: 1006, requesterId: 1006, requesterName: 'Priya Sharma', requesterAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=150', requesterTitle: 'Product Manager @ Microsoft', requestedAt: '2024-10-19T14:00:00Z' },
  ];

  const mockDirectory = [
    { id: 1001, fullName: 'Sarah Jenkins', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', title: 'Lead Designer @ Apple', email: 'sarah@example.com' },
    { id: 1002, fullName: 'Marcus Chen', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', title: 'Senior UX @ Meta', email: 'marcus@example.com' },
    { id: 1003, fullName: 'Elena Rodriguez', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', title: 'Principal Designer @ Netflix', email: 'elena@example.com' },
    { id: 1004, fullName: 'Amara Okafor', avatarUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=150', title: 'Design Lead @ Spotify', email: 'amara@example.com' },
    { id: 1005, fullName: 'Julian Rossi', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', title: 'UI Designer @ Airbnb', email: 'julian@example.com' },
    { id: 1006, fullName: 'Priya Sharma', avatarUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=150', title: 'Product Manager @ Microsoft', email: 'priya@example.com' },
    { id: 1010, fullName: 'Alex Turner', avatarUrl: null, title: 'Senior Engineer @ Google', email: 'alex@example.com' },
    { id: 1011, fullName: 'Yuki Tanaka', avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150', title: 'Data Scientist @ OpenAI', email: 'yuki@example.com' },
    { id: 1012, fullName: 'Carlos Mendez', avatarUrl: null, title: 'DevOps Lead @ AWS', email: 'carlos@example.com' },
    { id: 1013, fullName: 'Nina Petrov', avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150', title: 'Frontend Developer @ Airbnb', email: 'nina@example.com' },
    { id: 1014, fullName: 'Omar Hassan', avatarUrl: null, title: 'Product Designer @ Figma', email: 'omar@example.com' },
    { id: 1015, fullName: 'Lily Chen', avatarUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150', title: 'UX Researcher @ Apple', email: 'lily@example.com' },
  ];

  useEffect(() => {
    const fetchAll = async () => {
      setIsLoading(true);
      try {
        const [my, pending, dir] = await Promise.all([
          fetchMyConnections(),
          fetchPendingConnections(),
          fetchUserDirectory()
        ]);

        setMyConnections(my && my.length > 0 ? my : mockConnections);
        setPendingConnections(pending && pending.length > 0 ? pending : mockPending);
        setDirectory(dir && dir.length > 0 ? dir : mockDirectory);
      } catch (error) {
        console.error('Fetch connections error:', error);
        setMyConnections(mockConnections);
        setPendingConnections(mockPending);
        setDirectory(mockDirectory);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAll();
  }, []);

  const respondToConnection = async (connId: number, accept: boolean) => {
    setRespondingId(connId);
    try {
      await apiRespond(connId, accept ? 'Accepted' : 'Rejected');
      setPendingConnections(prev => prev.filter(c => c.id !== connId));
      if (accept) {
        const conn = pendingConnections.find(c => c.id === connId);
        if (conn) setMyConnections(prev => [...prev, { ...conn, addresseeName: conn.requesterName, addresseeAvatar: conn.requesterAvatar, addresseeTitle: conn.requesterTitle }]);
      }
    } catch (error) {
      console.error('Respond error:', error);
    }
    setRespondingId(null);
  };

  const sendConnection = async (userId: number) => {
    setConnectingId(userId);
    try {
      await sendConnectionRequest(userId);
    } catch (error) {
      console.error('Send connection error:', error);
    }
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
          <p className="text-xs font-semibold text-slate-500 mt-0.5">{myConnections.length} {t.connections.connections}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <LayoutDashboard className="w-5 h-5" /> {t.dashboard.nav.dashboard}
        </button>
        <button onClick={() => navigate('/home')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <HomeIcon className="w-5 h-5" /> {t.dashboard.nav.home}
        </button>
        <button onClick={() => navigate('/connections')} className="w-full flex items-center gap-4 px-4 py-3.5 bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400 rounded-xl font-bold text-sm transition-all">
          <Users className="w-5 h-5" /> {t.dashboard.nav.network}
        </button>
        <button onClick={() => navigate('/messages')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <MessageSquare className="w-5 h-5" /> {t.dashboard.nav.messages}
        </button>
        <button onClick={() => navigate('/jobs')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <Briefcase className="w-5 h-5" /> {t.dashboard.nav.jobs}
        </button>
      </nav>
      <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm flex items-center justify-center gap-2">
        {t.jobs.postJob}
      </button>
    </aside>
  );

  const filtered = (list: any[], key: string) =>
    list.filter(c => (c[key] || '').toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <>
      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)] max-w-[1500px]">
        <NavSidebar />

        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-[900px] mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">{t.connections.title}</h1>
                <p className="text-sm font-medium text-slate-500">{myConnections.length} {t.connections.connections} · {pendingConnections.length} {t.connections.pendingRequests}</p>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={t.connections.searchPlaceholder} className="pl-12 pr-4 py-2.5 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400 w-64 shadow-sm" />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-2xl mb-8 w-fit">
              {([['my', t.connections.tabs.my, myConnections.length], ['pending', t.connections.tabs.pending, pendingConnections.length], ['directory', t.connections.tabs.discover, directory.length]] as const).map(([tab, label, count]) => (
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
                            <p className="text-[10px] font-medium text-slate-400 mt-2 flex items-center gap-1"><Clock className="w-3 h-3" /> {t.connections.connected} {formatDate(conn.connectedAt)}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <button onClick={() => navigate('/messages')} className="flex-1 py-2 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-[#0057b7] hover:text-[#0057b7] transition-colors flex items-center justify-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> {t.connections.message}</button>
                          <button onClick={() => navigate(`/profile/${conn.addresseeId || conn.userId || conn.otherUserId || conn.id}`)} className="flex-1 py-2 bg-slate-50 dark:bg-white/5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5"><User className="w-3.5 h-3.5" /> {t.connections.viewProfile}</button>
                        </div>
                      </motion.div>
                    ))}
                    {filtered(myConnections, 'addresseeName').length === 0 && (
                      <div className="col-span-2 text-center py-16 text-slate-400">
                        <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p className="font-bold">{t.connections.noConnections}</p>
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
                        <p className="font-bold">{t.connections.noPending}</p>
                        <p className="text-sm mt-1">{t.connections.allCaughtUp}</p>
                      </div>
                    ) : pendingConnections.map((req, idx) => (
                      <motion.div key={req.id || idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 p-5 shadow-sm flex flex-col md:flex-row md:items-center gap-4">
                        <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
                          <img src={req.requesterAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(req.requesterName || 'U')}&background=0057b7&color=fff`} alt={req.requesterName} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-slate-900 dark:text-white">{req.requesterName}</h4>
                          <p className="text-xs font-medium text-slate-500 mt-0.5">{req.requesterTitle || 'Professional'}</p>
                          <p className="text-[10px] font-medium text-slate-400 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" /> {t.connections.requested} {formatDate(req.requestedAt)}</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button
                            onClick={() => respondToConnection(req.id, true)}
                            disabled={respondingId === req.id}
                            className="px-5 py-2 bg-[#0057b7] hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center gap-2 disabled:opacity-60"
                          >
                            <UserCheck className="w-4 h-4" /> {t.connections.accept}
                          </button>
                          <button
                            onClick={() => respondToConnection(req.id, false)}
                            disabled={respondingId === req.id}
                            className="px-5 py-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 rounded-xl text-sm font-bold transition-colors flex items-center gap-2 disabled:opacity-60"
                          >
                            <UserX className="w-4 h-4" /> {t.connections.decline}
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
                            <span className="flex items-center gap-1.5"><div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" /> {t.connections.sending}</span>
                          ) : <><UserPlus className="w-3.5 h-3.5" /> {t.connections.connect}</>}
                        </button>
                        <button
                          onClick={() => navigate(`/profile/${member.id}`)}
                          className="w-full mt-2 py-2 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-[#0057b7] hover:text-[#0057b7] transition-all flex items-center justify-center gap-1.5"
                        >
                          <User className="w-3.5 h-3.5" /> {t.connections.viewProfile}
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
    </>
  );
};

export default Connections;
