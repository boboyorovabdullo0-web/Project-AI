import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import {
  Search, LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Briefcase,
  Send, Plus, MoreHorizontal, User, LogOut, ArrowLeft, Smile, Paperclip, Phone, Video
} from 'lucide-react';
import ThemeLangToggle from './ThemeLangToggle';
import { motion, AnimatePresence } from 'framer-motion';

const Messages = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConv, setActiveConv] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoadingConvs, setIsLoadingConvs] = useState(true);
  const [isLoadingMsgs, setIsLoadingMsgs] = useState(false);
  const [sending, setSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const API_URL = import.meta.env.VITE_API_URL;

  const mockConversations = [
    { id: 1, participantName: 'Sarah Jenkins', participantAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', lastMessage: 'Thanks for the interview feedback!', lastMessageTime: '2024-10-20T10:30:00Z', unreadCount: 2 },
    { id: 2, participantName: 'Marcus Chen', participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', lastMessage: 'When can we schedule a call?', lastMessageTime: '2024-10-19T15:00:00Z', unreadCount: 0 },
    { id: 3, participantName: 'Amara Okafor', participantAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=150', lastMessage: 'I have submitted the portfolio.', lastMessageTime: '2024-10-18T09:00:00Z', unreadCount: 1 },
    { id: 4, participantName: 'Elena Rodriguez', participantAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', lastMessage: 'Looking forward to next steps!', lastMessageTime: '2024-10-17T14:20:00Z', unreadCount: 0 },
    { id: 5, participantName: 'Julian Rossi', participantAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', lastMessage: 'Let me know if you need anything else.', lastMessageTime: '2024-10-15T11:00:00Z', unreadCount: 0 },
  ];

  const mockMessages: Record<number, any[]> = {
    1: [
      { id: 1, senderId: 99, content: 'Hi! I saw your application for the Product Designer role.', sentAt: '2024-10-20T09:00:00Z' },
      { id: 2, senderId: 1, content: 'Thank you so much! I am very excited about this opportunity.', sentAt: '2024-10-20T09:05:00Z' },
      { id: 3, senderId: 99, content: 'We were impressed with your portfolio. Can you come in for an interview next week?', sentAt: '2024-10-20T09:10:00Z' },
      { id: 4, senderId: 1, content: 'Absolutely! I am available Monday or Wednesday afternoon. Which works best for you?', sentAt: '2024-10-20T09:15:00Z' },
      { id: 5, senderId: 99, content: 'Wednesday at 2pm works great. We will send a calendar invite shortly.', sentAt: '2024-10-20T10:00:00Z' },
      { id: 6, senderId: 1, content: 'Thanks for the interview feedback!', sentAt: '2024-10-20T10:30:00Z' },
    ],
    2: [
      { id: 1, senderId: 2, content: 'Hello! I reviewed your profile and I think you would be a great fit for our UX team.', sentAt: '2024-10-19T14:00:00Z' },
      { id: 2, senderId: 99, content: 'That sounds interesting! Tell me more about the role.', sentAt: '2024-10-19T14:30:00Z' },
      { id: 3, senderId: 2, content: 'When can we schedule a call?', sentAt: '2024-10-19T15:00:00Z' },
    ],
    3: [
      { id: 1, senderId: 3, content: 'Hi, I wanted to follow up on my application for the Design Lead position.', sentAt: '2024-10-18T08:00:00Z' },
      { id: 2, senderId: 99, content: 'Thank you for following up. We are reviewing applications now.', sentAt: '2024-10-18T08:30:00Z' },
      { id: 3, senderId: 3, content: 'I have submitted the portfolio.', sentAt: '2024-10-18T09:00:00Z' },
    ],
  };

  const myUserId = (user as any)?.id || 99;

  useEffect(() => {
    const fetch_convs = async () => {
      setIsLoadingConvs(true);
      try {
        const res = await fetch(`${API_URL}/api/Conversation`, {
          headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.data?.length > 0) {
            setConversations(data.data);
          } else {
            setConversations(mockConversations);
          }
        } else {
          setConversations(mockConversations);
        }
      } catch {
        setConversations(mockConversations);
      } finally {
        setIsLoadingConvs(false);
      }
    };
    fetch_convs();
  }, [token]);

  useEffect(() => {
    if (!activeConv) return;
    const fetchMessages = async () => {
      setIsLoadingMsgs(true);
      try {
        const res = await fetch(`${API_URL}/api/Message/by-conversation/${activeConv.id}`, {
          headers: { Authorization: `Bearer ${token}`, accept: 'application/json' }
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.data?.length > 0) {
            setMessages(data.data);
          } else {
            setMessages(mockMessages[activeConv.id] || []);
          }
        } else {
          setMessages(mockMessages[activeConv.id] || []);
        }
      } catch {
        setMessages(mockMessages[activeConv.id] || []);
      } finally {
        setIsLoadingMsgs(false);
      }
    };
    fetchMessages();
  }, [activeConv?.id, token]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeConv) return;
    setSending(true);
    const optimistic = { id: Date.now(), senderId: myUserId, content: newMessage, sentAt: new Date().toISOString() };
    setMessages(prev => [...prev, optimistic]);
    setNewMessage('');
    try {
      await fetch(`${API_URL}/api/Message`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ conversationId: activeConv.id, content: newMessage })
      });
    } catch {}
    setSending(false);
  };

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const diff = Math.floor((today.getTime() - d.getTime()) / 86400000);
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return d.toLocaleDateString([], { weekday: 'short' });
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const filteredConvs = conversations.filter(c =>
    (c.participantName || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const Sidebar = () => (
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
          { label: 'Messages', icon: MessageSquare, path: '/messages', active: true },
        ].map(({ label, icon: Icon, path, active }) => (
          <button key={label} onClick={() => navigate(path)} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-sm transition-all ${active ? 'bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`}>
            <Icon className="w-5 h-5" /> {label}
          </button>
        ))}
      </nav>
      <button onClick={() => navigate('/jobs')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm">Post a Job</button>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col">
      {/* Navbar */}
      <header className="h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm shrink-0">
        <div className="flex items-center gap-10">
          <h1 onClick={() => navigate('/')} className="text-xl font-black text-[#0057b7] dark:text-blue-400 tracking-tight cursor-pointer uppercase">AII JOB</h1>
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => navigate('/jobs')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Jobs</button>
            <button onClick={() => navigate('/messages')} className="text-sm font-bold text-[#0057b7] dark:text-blue-400 transition-colors">Messaging</button>
            <button onClick={() => navigate('/connections')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Connections</button>
            <button onClick={() => navigate('/notifications')} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-[#0057b7] transition-colors">Notifications</button>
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

      <div className="flex flex-1 min-h-0 max-w-[1500px] mx-auto w-full">
        <Sidebar />

        {/* Conversations List Panel */}
        <div className={`w-full lg:w-[340px] flex flex-col border-r border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e293b] shrink-0 ${activeConv ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-5 border-b border-slate-100 dark:border-white/5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">Messages</h2>
              <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#0057b7] text-white hover:bg-blue-700 transition-colors shadow-sm">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search conversations..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {isLoadingConvs ? (
              <div className="flex items-center justify-center py-10"><div className="animate-spin w-6 h-6 border-2 border-[#0057b7] border-t-transparent rounded-full" /></div>
            ) : filteredConvs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center px-6">
                <MessageSquare className="w-10 h-10 text-slate-300 mb-3" />
                <p className="text-sm font-bold text-slate-500">No conversations yet</p>
                <p className="text-xs text-slate-400 mt-1">Start a new message to connect</p>
              </div>
            ) : filteredConvs.map(conv => (
              <button key={conv.id} onClick={() => setActiveConv(conv)} className={`w-full flex items-start gap-3 px-5 py-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors border-b border-slate-50 dark:border-white/5 text-left ${activeConv?.id === conv.id ? 'bg-blue-50 dark:bg-blue-900/10' : ''}`}>
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src={conv.participantAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(conv.participantName || 'U')}&background=0057b7&color=fff`} alt={conv.participantName} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white dark:border-[#1e293b]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h4 className={`text-sm font-bold truncate ${conv.unreadCount > 0 ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>{conv.participantName}</h4>
                    <span className="text-[10px] font-medium text-slate-400 shrink-0 ml-2">{formatTime(conv.lastMessageTime)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'font-bold text-slate-700 dark:text-slate-300' : 'font-medium text-slate-400'}`}>{conv.lastMessage}</p>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 w-5 h-5 shrink-0 bg-[#0057b7] text-white text-[10px] font-black rounded-full flex items-center justify-center">{conv.unreadCount}</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Panel */}
        <div className={`flex-1 flex flex-col min-h-0 ${!activeConv ? 'hidden lg:flex' : 'flex'}`}>
          {!activeConv ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 rounded-3xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-6">
                <MessageSquare className="w-10 h-10 text-[#0057b7]" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">Your Messages</h3>
              <p className="text-sm font-medium text-slate-500 max-w-xs">Select a conversation on the left to start chatting with candidates and connections.</p>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div className="h-20 px-6 flex items-center gap-4 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e293b] shrink-0">
                <button onClick={() => setActiveConv(null)} className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
                  <img src={activeConv.participantAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(activeConv.participantName || 'U')}&background=0057b7&color=fff`} alt={activeConv.participantName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-sm text-slate-900 dark:text-white">{activeConv.participantName}</h4>
                  <p className="text-xs font-medium text-emerald-500">Online</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-[#0057b7] transition-colors"><Phone className="w-4 h-4" /></button>
                  <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-[#0057b7] transition-colors"><Video className="w-4 h-4" /></button>
                  <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#f8fafc] dark:bg-[#0f172a]">
                {isLoadingMsgs ? (
                  <div className="flex items-center justify-center py-10"><div className="animate-spin w-6 h-6 border-2 border-[#0057b7] border-t-transparent rounded-full" /></div>
                ) : messages.map((msg, idx) => {
                  const isMe = msg.senderId === myUserId;
                  return (
                    <motion.div key={msg.id || idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex items-end gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                      {!isMe && (
                        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-white/10">
                          <img src={activeConv.participantAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(activeConv.participantName || 'U')}&background=0057b7&color=fff`} alt="" className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className={`max-w-[65%] px-4 py-3 rounded-2xl text-sm font-medium leading-relaxed ${isMe ? 'bg-[#0057b7] text-white rounded-br-sm' : 'bg-white dark:bg-[#1e293b] text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-white/10 rounded-bl-sm'}`}>
                        {msg.content}
                        <p className={`text-[10px] mt-1 font-medium ${isMe ? 'text-blue-200 text-right' : 'text-slate-400'}`}>{formatTime(msg.sentAt)}</p>
                      </div>
                    </motion.div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 bg-white dark:bg-[#1e293b] border-t border-slate-200 dark:border-white/10 shrink-0">
                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-[#0057b7] transition-colors"><Paperclip className="w-5 h-5" /></button>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={e => setNewMessage(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                      placeholder="Type a message..."
                      className="w-full px-5 py-3 bg-slate-50 dark:bg-white/5 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400 pr-12"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0057b7] transition-colors"><Smile className="w-5 h-5" /></button>
                  </div>
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim() || sending}
                    className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#0057b7] hover:bg-blue-700 text-white shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
