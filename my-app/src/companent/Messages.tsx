import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import {
  Search, LayoutDashboard, Home as HomeIcon, FileText, MessageSquare, Briefcase,
  Send, Plus, MoreHorizontal, User, LogOut, ArrowLeft, Smile, Paperclip, Phone, Video, X, Trash2
} from 'lucide-react';
import ThemeLangToggle from './ThemeLangToggle';
import { motion, AnimatePresence } from 'framer-motion';

const Messages = () => {
  const navigate = useNavigate();
  const { t, user, logout, fetchConversations, fetchMessages, sendMessage: apiSendMessage, fetchUserDirectory, createConversation, deleteConversation } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConv, setActiveConv] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoadingConvs, setIsLoadingConvs] = useState(true);
  const [isLoadingMsgs, setIsLoadingMsgs] = useState(false);
  const [sending, setSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewMsgModalOpen, setIsNewMsgModalOpen] = useState(false);
  const [directory, setDirectory] = useState<any[]>([]);
  const [isLoadingDirectory, setIsLoadingDirectory] = useState(false);
  const [dirSearch, setDirSearch] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const myUserId = (user as any)?.id || 0;

  useEffect(() => {
    const fetch_data = async () => {
      setIsLoadingConvs(true);
      try {
        const [convData, dirData] = await Promise.all([
          fetchConversations().catch(() => []),
          fetchUserDirectory().catch(() => [])
        ]);
        
        let normalized: any[] = [];
        if (convData && Array.isArray(convData)) {
          normalized = convData.map((c: any) => {
            const dirUser = (dirData && Array.isArray(dirData)) ? dirData.find(u => u.id === (c.otherUserId || c.participantId)) : null;
            return {
              id: c.id,
              participantId: c.otherUserId || c.participantId || null,
              participantName:
                c.participantName ||
                c.otherUser?.fullName ||
                c.otherUser?.full_name ||
                c.participant?.fullName ||
                dirUser?.fullName ||
                dirUser?.full_name ||
                dirUser?.email ||
                c.title ||
                t.messages.unknownUser,
              participantAvatar:
                c.participantAvatar ||
                c.otherUser?.avatarUrl ||
                c.otherUser?.avatar ||
                dirUser?.avatarUrl ||
                dirUser?.avatar ||
                null,
              lastMessage:
                c.lastMessage ||
                c.lastMessage?.content ||
                c.recentMessage?.content ||
                '',
              lastMessageTime:
                c.lastMessageTime ||
                c.lastMessage?.sentAt ||
                c.updatedAt ||
                new Date().toISOString(),
              unreadCount: c.unreadCount || 0,
              isNew: false
            };
          });
        }

        if (dirData && Array.isArray(dirData)) {
          dirData.forEach(u => {
            const hasConv = normalized.some(c => c.participantId === u.id);
            if (!hasConv && u.id !== myUserId) {
              const name = u.fullName || u.full_name || u.email || 'User';
              normalized.push({
                id: `new_${u.id}`,
                participantId: u.id,
                participantName: name,
                participantAvatar: u.avatarUrl || u.avatar || u.profile?.avatarUrl || null,
                lastMessage: t.messages.startConversation,
                lastMessageTime: new Date().toISOString(),
                unreadCount: 0,
                isNew: true
              });
            }
          });
        }
        
        normalized.sort((a, b) => new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime());
        setConversations(normalized);
      } catch (error) {
        console.error('Fetch data error:', error);
        setConversations([]);
      } finally {
        setIsLoadingConvs(false);
      }
    };
    fetch_data();
  }, [myUserId]);

  useEffect(() => {
    if (!activeConv) return;
    if (activeConv.isNew) {
      setMessages([]);
      setIsLoadingMsgs(false);
      return;
    }
    const fetchMsgs = async () => {
      setIsLoadingMsgs(true);
      try {
        const data = await fetchMessages(activeConv.id);
        if (data && Array.isArray(data)) {
          const normalized = data.map((m: any) => ({
            id: m.id,
            senderId: m.senderId || m.userId || m.sender?.id || 0,
            content: m.content || m.text || '',
            sentAt: m.sentAt || m.createdAt || m.timestamp || new Date().toISOString(),
          }));
          setMessages(normalized);
        } else {
          setMessages([]);
        }
      } catch (error) {
        console.error('Fetch messages error:', error);
        setMessages([]);
      } finally {
        setIsLoadingMsgs(false);
      }
    };
    fetchMsgs();
  }, [activeConv?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeConv) return;
    setSending(true);
    const messageText = newMessage;
    setNewMessage('');

    let convIdToUse = activeConv.id;

    if (activeConv.isNew) {
      try {
        const newConv = await createConversation(activeConv.participantId);
        if (newConv && newConv.id) {
          convIdToUse = newConv.id;
          const updatedConv = { 
            ...activeConv, 
            id: newConv.id, 
            isNew: false, 
            lastMessage: messageText, 
            lastMessageTime: new Date().toISOString() 
          };
          setActiveConv(updatedConv);
          setConversations(prev => {
            const filtered = prev.filter(c => c.id !== activeConv.id);
            return [updatedConv, ...filtered];
          });
        } else {
           throw new Error("Failed to create conversation");
        }
      } catch (err) {
         console.error('Failed to create conversation before sending', err);
         setSending(false);
         alert(t.messages.failedCreate);
         return;
      }
    }

    const optimistic = { id: Date.now(), senderId: myUserId, content: messageText, sentAt: new Date().toISOString() };
    setMessages(prev => [...prev, optimistic]);

    if (!activeConv.isNew) {
      setConversations(prev => {
        const updatedConv = { ...activeConv, lastMessage: messageText, lastMessageTime: optimistic.sentAt };
        const filtered = prev.filter(c => c.id !== activeConv.id);
        return [updatedConv, ...filtered];
      });
    }

    try {
      await apiSendMessage(convIdToUse, messageText);
    } catch (error) {
      console.error('Send message error:', error);
    } finally {
      setSending(false);
    }
  };

  const handleDeleteChat = async () => {
    if (!activeConv || activeConv.isNew) return;
    if (window.confirm(t.messages.deleteConfirm)) {
      try {
        await deleteConversation(activeConv.id);
        setConversations(prev => prev.filter(c => c.id !== activeConv.id));
        setActiveConv(null);
        setMessages([]);
      } catch (error) {
        console.error('Failed to delete conversation:', error);
        alert(t.messages.failedDelete);
      }
    }
  };

  const startNewConversation = async (participantId: number) => {
    setIsNewMsgModalOpen(false);
    try {
      const existing = conversations.find(c => c.participantId === participantId);
      if (existing) {
        setActiveConv(existing);
        return;
      }
      const newConv = await createConversation(participantId);
      if (newConv) {
        setConversations(prev => [newConv, ...prev]);
        setActiveConv(newConv);
      }
    } catch (error) {
      console.error('Start conversation error:', error);
      alert(t.messages.failedCreate);
    }
  };

  const openNewMsgModal = async () => {
    setIsNewMsgModalOpen(true);
    setIsLoadingDirectory(true);
    try {
      const data = await fetchUserDirectory();
      setDirectory(data);
    } catch (error) {
      console.error('Fetch directory error:', error);
    } finally {
      setIsLoadingDirectory(false);
    }
  };

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const diff = Math.floor((today.getTime() - d.getTime()) / 86400000);
    if (diff === 1) return t.messages.yesterday;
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
          <p className="text-xs font-semibold text-slate-500 mt-0.5">{t.messages.member}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <LayoutDashboard className="w-5 h-5" /> {t.dashboard.nav.dashboard}
        </button>
        <button onClick={() => navigate('/home')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <HomeIcon className="w-5 h-5" /> {t.dashboard.nav.home}
        </button>
        <button onClick={() => navigate('/jobs')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <Briefcase className="w-5 h-5" /> {t.dashboard.nav.jobs}
        </button>
        <button onClick={() => navigate('/applications')} className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all">
          <FileText className="w-5 h-5" /> {t.dashboard.nav.apps}
        </button>
        <button onClick={() => navigate('/messages')} className="w-full flex items-center gap-4 px-4 py-3.5 bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400 rounded-xl font-bold text-sm transition-all">
          <MessageSquare className="w-5 h-5" /> {t.dashboard.nav.messages}
        </button>
      </nav>
      <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm flex items-center justify-center gap-2">
        {t.jobs.postJob}
      </button>
    </aside>
  );

  return (
    <div className="mx-auto flex flex-col lg:flex-row h-[calc(100vh-80px)] max-w-[1500px]">
      <Sidebar />
      <main className="flex-1 flex overflow-hidden">
        {/* Conversations List Panel */}
        <div className={`w-full lg:w-[340px] flex flex-col border-r border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e293b] shrink-0 ${activeConv ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-5 border-b border-slate-100 dark:border-white/5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">Messages</h2>
              <button 
                onClick={openNewMsgModal}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#0057b7] text-white hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={t.messages.searchPlaceholder} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white placeholder:text-slate-400" />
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
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">{t.messages.title}</h3>
              <p className="text-sm font-medium text-slate-500 max-w-xs">{t.messages.subtitle}</p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col min-h-0">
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
                  <p className="text-xs font-medium text-emerald-500">{t.messages.online}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-[#0057b7] transition-colors"><Phone className="w-4 h-4" /></button>
                  <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-[#0057b7] transition-colors"><Video className="w-4 h-4" /></button>
                  <button onClick={handleDeleteChat} className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-red-50 dark:hover:bg-red-500/10 text-slate-400 hover:text-red-500 transition-colors" title="Delete Chat"><Trash2 className="w-4 h-4" /></button>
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
                      placeholder={t.messages.typeMessage}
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
            </div>
          )}
        </div>
      </main>

      {/* New Message Modal */}
      <AnimatePresence>
        {isNewMsgModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNewMsgModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-white dark:bg-[#1e293b] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">New Message</h3>
                <button onClick={() => setIsNewMsgModalOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-4">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    value={dirSearch}
                    onChange={e => setDirSearch(e.target.value)}
                    placeholder="Search people..." 
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-white/5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 outline-none dark:text-white"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2">
                {isLoadingDirectory ? (
                  <div className="flex justify-center py-10">
                    <div className="animate-spin w-6 h-6 border-2 border-[#0057b7] border-t-transparent rounded-full" />
                  </div>
                ) : (() => {
                  const filtered = directory.filter(u => {
                    const name = u.fullName || u.full_name || u.email || '';
                    return name.toLowerCase().includes(dirSearch.toLowerCase());
                  });
                  return filtered.length === 0 ? (
                    <div className="text-center py-10">
                      <p className="text-sm font-medium text-slate-500">No people found</p>
                    </div>
                  ) : filtered.map(u => {
                    const name = u.fullName || u.full_name || u.email || 'User';
                    const avatar = u.avatarUrl || u.avatar || u.profile?.avatarUrl || null;
                    const subtitle = u.profile?.headline || u.role || u.email || 'Professional';
                    return (
                      <button
                        key={u.id}
                        onClick={() => startNewConversation(u.id)}
                        className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left group"
                      >
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 shrink-0">
                          <img src={avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0057b7&color=fff`} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors truncate">{name}</h4>
                          <p className="text-xs font-medium text-slate-500 truncate">{subtitle}</p>
                        </div>
                        <Plus className="w-4 h-4 text-slate-300 group-hover:text-[#0057b7] transition-colors shrink-0" />
                      </button>
                    );
                  });
                })()}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Messages;
