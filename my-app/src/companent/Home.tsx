import React, { useState, useEffect } from 'react';
import { 
  Search, Bell, MessageSquare, Users, Home as HomeIcon, Briefcase, 
  LayoutDashboard, Brain, FileText, ChevronRight, UserPlus,
  User, TrendingUp, Zap, FileSearch, Sparkles, Image as ImageIcon, Calendar, MoreHorizontal, ThumbsUp, MessageCircle, Share2, LogOut, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import ThemeLangToggle from './ThemeLangToggle';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();
  const { t, user, fetchFeed, createPost, deletePost, likePost, addComment, deleteComment, fetchMembers, logout, fetchConversations, fetchUserDirectory, uploadPhoto } = useApp();
  
  const [posts, setPosts] = useState<any[]>([]);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [members, setMembers] = useState<any[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [newPostImageFile, setNewPostImageFile] = useState<File | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isPosting, setIsPosting] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewPostImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPostImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  const [isLoading, setIsLoading] = useState(true);
  const [activeCommentPostId, setActiveCommentPostId] = useState<number | null>(null);
  const [commentContent, setCommentContent] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [shareToast, setShareToast] = useState<number | null>(null);
  const [shareModal, setShareModal] = useState<any | null>(null);
  const [shareSearch, setShareSearch] = useState('');
  const [shareConvs, setShareConvs] = useState<any[]>([]);
  const [shareSent, setShareSent] = useState<number | null>(null);
  const [copyDone, setCopyDone] = useState(false);

  // LocalStorage-backed liked posts — persists across refresh
  const LIKED_KEY = `aijob_liked_${user?.id || 'anon'}`;
  const getLikedSet = (): Set<number> => {
    try { return new Set(JSON.parse(localStorage.getItem(LIKED_KEY) || '[]')); }
    catch { return new Set(); }
  };
  const saveLiked = (ids: Set<number>) => {
    localStorage.setItem(LIKED_KEY, JSON.stringify([...ids]));
  };

  // LocalStorage-backed comments — persists across refresh
  const COMMENTS_KEY = `aijob_comments_${user?.id || 'anon'}`;
  const getLocalComments = () => {
    try { return JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}'); }
    catch { return {}; }
  };
  const saveLocalComments = (commentsMap: any) => {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(commentsMap));
  };

  useEffect(() => {
    loadFeed();
    loadMembers();
  }, []);

  const normalizePosts = (data: any[], prevPosts: any[]) => {
    const likedSet = getLikedSet();
    const localComments = getLocalComments();
    return (data || []).map((newPost: any) => {
      // Normalize isLiked: API field OR localStorage fallback
      const apiIsLiked = newPost.isLiked ?? newPost.liked ?? newPost.userLiked ?? newPost.hasLiked ?? newPost.likedByMe ?? false;
      const isLiked = apiIsLiked || likedSet.has(newPost.id);
      const apiLikesCount = newPost.likesCount ?? newPost._count?.likes ?? newPost.likes?.length ?? 0;
      const apiComments = Array.isArray(newPost.comments) ? newPost.comments : [];
      const savedComments = localComments[newPost.id] || [];

      // Merge API comments with local storage optimistic comments
      const mergedCommentsMap = new Map();
      apiComments.forEach((c: any) => mergedCommentsMap.set(c.id, c));
      savedComments.forEach((c: any) => {
          if (!mergedCommentsMap.has(c.id)) {
             mergedCommentsMap.set(c.id, c);
          }
      });
      const finalComments = Array.from(mergedCommentsMap.values()).sort((a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

      return {
        ...newPost,
        isLiked,
        likesCount: isLiked && !apiIsLiked ? apiLikesCount + 1 : apiLikesCount,
        commentsCount: finalComments.length,
        comments: finalComments,
      };
    });
  };

  const loadFeed = async () => {
    try {
      const data = await fetchFeed();
      setPosts(prevPosts => normalizePosts(data, prevPosts));
    } catch (err) {
      console.error('Error loading feed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMembers = async () => {
    try {
      const data = await fetchMembers(1);
      setMembers(data || []);
    } catch (err) {
      console.error('Error loading members:', err);
    }
  };

  const handleCreatePost = async () => {
    if (!newPostContent.trim() && !newPostImage) return;
    setIsPosting(true);
    try {
      let finalImageUrl = undefined;
      
      if (newPostImageFile) {
        try {
          const uploadResult = await uploadPhoto(newPostImageFile);
          finalImageUrl = uploadResult.url || uploadResult;
        } catch (uploadErr) {
          console.error("Failed to upload photo:", uploadErr);
          alert("Failed to upload image. It might be too large.");
          setIsPosting(false);
          return;
        }
      } else if (newPostImage) {
        finalImageUrl = newPostImage;
      }

      await createPost({ content: newPostContent, imageUrl: finalImageUrl });
      setNewPostContent('');
      setNewPostImage(null);
      setNewPostImageFile(null);
      loadFeed();
    } catch (err) {
      console.error('Error creating post:', err);
    } finally {
      setIsPosting(false);
    }
  };

  const handleDeletePost = async (postId: number) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    
    // Optimistic UI update
    setPosts(prev => prev.filter(p => p.id !== postId));
    
    try {
      await deletePost(postId);
    } catch (err) {
      console.error('Error deleting post:', err);
      loadFeed();
    }
  };

  const handleLike = async (postId: number) => {
    const likedSet = getLikedSet();
    const currentPost = posts.find(p => p.id === postId);
    const wasLiked = currentPost?.isLiked ?? false;
    const nowLiked = !wasLiked;

    // Save to localStorage immediately
    if (nowLiked) likedSet.add(postId);
    else likedSet.delete(postId);
    saveLiked(likedSet);

    // Optimistic UI update
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: nowLiked,
          likesCount: nowLiked ? (post.likesCount || 0) + 1 : Math.max(0, (post.likesCount || 1) - 1)
        };
      }
      return post;
    }));

    try {
      await likePost(postId);
    } catch (err) {
      console.error('Error liking post:', err);
      // Revert localStorage on error
      if (nowLiked) likedSet.delete(postId);
      else likedSet.add(postId);
      saveLiked(likedSet);
      // Revert UI
      setPosts(prev => prev.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: wasLiked,
            likesCount: wasLiked ? (post.likesCount || 0) + 1 : Math.max(0, (post.likesCount || 1) - 1)
          };
        }
        return post;
      }));
    }
  };

  const handleAddComment = async (postId: number) => {
    if (!commentContent.trim()) return;

    const newComment = {
      id: Date.now(),
      content: commentContent,
      authorName: user?.fullName || 'User',
      userId: user?.id,
      user: { fullName: user?.fullName || 'User', avatarUrl: (user as any)?.avatar || null },
      createdAt: new Date().toISOString(),
      isOptimistic: true
    };

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const updated = [...(post.comments || []), newComment];
        const localComments = getLocalComments();
        localComments[postId] = updated;
        saveLocalComments(localComments);
        return { ...post, comments: updated, commentsCount: updated.length };
      }
      return post;
    }));

    const text = commentContent;
    setCommentContent('');
    setIsSubmittingComment(true);
    try {
      await addComment(postId, text);
      setTimeout(() => loadFeed(), 1000);
    } catch (err) {
      console.error('Error adding comment:', err);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (postId: number, commentId: number) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const updated = (post.comments || []).filter((c: any) => c.id !== commentId);
        const localComments = getLocalComments();
        localComments[postId] = updated;
        saveLocalComments(localComments);
        return { ...post, comments: updated, commentsCount: updated.length };
      }
      return post;
    }));

    try {
      await deleteComment(postId, commentId);
    } catch (err) {
      console.error('Error deleting comment:', err);
    }
  };

  const openShareModal = async (post: any) => {
    setShareModal(post);
    setShareSearch('');
    setShareSent(null);
    setCopyDone(false);
    try {
      const convs = await fetchConversations();
      setShareConvs(convs || []);
    } catch {
      setShareConvs([]);
    }
  };

  const handleCopyLink = (postId: number) => {
    const url = `${window.location.origin}/post/${postId}`;
    navigator.clipboard?.writeText(url).catch(() => {
      const el = document.createElement('textarea');
      el.value = url;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    });
    setCopyDone(true);
    setTimeout(() => setCopyDone(false), 2500);
  };

  return (
    <>
      {/* Main Layout Grid */}
      <div className="mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        
        {/* Column 1: Left Navigation Sidebar */}
        <aside className="w-full lg:w-[260px] flex flex-col bg-white dark:bg-[#1e293b] border-r border-slate-200 dark:border-white/10 px-6 py-8 shrink-0">
          {/* User Profile Summary */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 mb-4 shadow-sm">
               <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <h3 className="font-bold text-[15px] text-slate-900 dark:text-white">
              {user?.fullName || user?.first_name ? `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || user?.fullName : 'User'}
            </h3>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Senior UI Architect</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full flex items-center gap-4 px-4 py-3.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl font-bold text-sm transition-all"
            >
              <LayoutDashboard className="w-5 h-5" /> {t.dashboard.nav.dashboard}
            </button>
            <button 
              onClick={() => navigate('/home')}
              className="w-full flex items-center gap-4 px-4 py-3.5 bg-blue-50 dark:bg-blue-900/20 text-[#0057b7] dark:text-blue-400 rounded-xl font-bold text-sm transition-all"
            >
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

          {/* Post a Job Button */}
          <button onClick={() => navigate('/organization')} className="w-full bg-[#0057b7] hover:bg-blue-700 text-white font-bold text-sm rounded-xl py-4 mt-10 transition-colors shadow-sm">
            {t.jobs.postJob}
          </button>
        </aside>

        {/* Right Side Wrapper for the 3 remaining columns */}
        <div className="flex-1 p-6 lg:p-8">
           <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-6">
              
        {/* Column 2: Profile Stats & Groups */}
        <aside className="flex flex-col gap-6">
           {/* Profile Card */}
           <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden">
              <div className="h-16 bg-[#0057b7] dark:bg-blue-700" />
              <div className="px-5 pb-5">
                 <div className="w-16 h-16 rounded-xl border-4 border-white dark:border-[#1e293b] bg-slate-200 overflow-hidden shadow-sm -mt-8 mb-3">
                    <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} alt="Avatar" className="w-full h-full object-cover" />
                 </div>
                 <h2 className="text-[15px] font-bold text-slate-900 dark:text-white leading-tight">
                    {user?.fullName || user?.first_name ? `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || user?.fullName : 'User'}
                 </h2>
                 <p className="text-[11px] text-slate-500 font-medium mt-1 mb-6 leading-relaxed">Senior UI Architect at<br/>NeoDesign Systems</p>
                 
                 <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-white/10">
                    <div className="space-y-2">
                       <div className="flex justify-between items-center text-[11px] font-bold">
                          <span className="text-slate-600 dark:text-slate-300">Profile Strength</span>
                          <span className="text-[#0057b7] dark:text-blue-400">85%</span>
                       </div>
                       <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full w-[85%] bg-[#0057b7] dark:bg-blue-500 rounded-full" />
                       </div>
                    </div>
                 </div>

                 <div className="space-y-3 mt-6 pt-5 border-t border-slate-100 dark:border-white/10">
                    <div className="flex justify-between items-center">
                       <span className="text-[11px] font-bold text-slate-500">Profile Views</span>
                       <span className="text-[12px] font-black text-[#0057b7] dark:text-blue-400">1,248</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-[11px] font-bold text-slate-500">Post impressions</span>
                       <span className="text-[12px] font-black text-[#0057b7] dark:text-blue-400">5.2k</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-sm">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">RECENT GROUPS</h4>
              <div className="space-y-4">
                 <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">UI/UX Leadership</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Brain className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Digital Product Design</span>
                 </div>
              </div>
           </div>
        </aside>

        <main className="min-w-0 flex flex-col gap-6">
          
          <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] border border-slate-200 dark:border-white/10 p-5 shadow-sm">
             <div className="flex gap-4 mb-4">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-white/10">
                   <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                   <input 
                     type="text" 
                     value={newPostContent}
                     onChange={(e) => setNewPostContent(e.target.value)}
                     placeholder="Start a post about a new project..."
                     className="w-full bg-[#f8fafc] dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-full py-2.5 px-5 text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white transition-all outline-none"
                   />
                </div>
             </div>
             {newPostImage && (
                <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden border border-slate-200 dark:border-white/10">
                   <img src={newPostImage} alt="New Post Preview" className="w-full h-full object-cover" />
                   <button 
                     onClick={() => { setNewPostImage(null); setNewPostImageFile(null); }}
                     className="absolute top-2 right-2 bg-slate-900/50 hover:bg-slate-900/70 text-white rounded-full p-1.5 transition-colors"
                   >
                     <X className="w-4 h-4" />
                   </button>
                </div>
             )}
             <div className="flex items-center justify-around pt-2">
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 hover:text-[#0057b7] text-slate-500 font-bold text-xs transition-colors py-2 px-4 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5"
                >
                   <ImageIcon className="w-4 h-4 text-[#0057b7]" /> Media
                </button>
                <button className="flex items-center gap-2 hover:text-orange-500 text-slate-500 font-bold text-xs transition-colors py-2 px-4 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5">
                   <Calendar className="w-4 h-4 text-orange-500" /> Event
                </button>
                <button className="flex items-center gap-2 hover:text-emerald-500 text-slate-500 font-bold text-xs transition-colors py-2 px-4 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5">
                   <FileText className="w-4 h-4 text-emerald-500" /> Write Article
                </button>
             </div>
             {(newPostContent || newPostImage) && (
               <div className="flex justify-end mt-4 pt-4 border-t border-slate-100 dark:border-white/5">
                  <button 
                    onClick={handleCreatePost} 
                    disabled={isPosting} 
                    className="bg-[#0057b7] text-white px-6 py-2 rounded-full font-black text-xs shadow-sm disabled:opacity-50 hover:bg-blue-700 transition-colors"
                  >
                    {isPosting ? 'Posting...' : 'Post'}
                  </button>
               </div>
             )}
          </div>

          {/* Featured Opportunities */}
          <div>
            <div className="flex justify-between items-center mb-4 px-2">
               <h3 className="text-sm font-bold text-slate-900 dark:text-white">Featured Opportunities</h3>
               <button className="text-xs font-bold text-[#0057b7] dark:text-blue-400 hover:underline">View all</button>
            </div>
            <div className="space-y-3">
               {/* Opportunity 1 */}
               <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-sm flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-[#e0f2fe] flex items-center justify-center shrink-0">
                     <Brain className="w-5 h-5 text-cyan-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                     <h4 className="font-bold text-sm text-slate-900 dark:text-white">Principal Product Designer</h4>
                     <p className="text-[11px] font-medium text-slate-500 mb-3">Lumina Tech Systems • London, UK (Remote)</p>
                     <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-blue-50 text-[#0057b7] font-bold text-[10px] rounded-md">$140k - $180k</span>
                        <span className="text-[10px] text-slate-400 font-medium">2 hours ago</span>
                     </div>
                  </div>
                  <button className="bg-[#0057b7] text-white px-4 py-2 rounded-full font-bold text-xs shrink-0 hover:bg-blue-700">Quick Apply</button>
               </div>
               
               {/* Opportunity 2 */}
               <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-sm flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-[#0f172a] flex items-center justify-center shrink-0">
                     <TrendingUp className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                     <h4 className="font-bold text-sm text-slate-900 dark:text-white">Senior Experience Architect</h4>
                     <p className="text-[11px] font-medium text-slate-500 mb-3">Vertex Dynamics • San Francisco, CA</p>
                     <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-blue-50 text-[#0057b7] font-bold text-[10px] rounded-md">$160k - $240k</span>
                        <span className="text-[10px] text-slate-400 font-medium">5 hours ago</span>
                     </div>
                  </div>
                  <button className="bg-[#0057b7] text-white px-4 py-2 rounded-full font-bold text-xs shrink-0 hover:bg-blue-700">Quick Apply</button>
               </div>
            </div>
          </div>

          {/* Feed List */}
          <div className="space-y-6 mt-4">
              {isLoading ? (
                 <div className="space-y-6">
                    {[1,2,3].map(i => (
                      <div key={i} className="h-64 bg-white dark:bg-[#1e293b] rounded-2xl animate-pulse border border-slate-200 dark:border-white/10 shadow-sm" />
                    ))}
                 </div>
              ) : (
                posts.map(post => (
                  <motion.div 
                    layout 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    key={post.id} 
                    className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden"
                  >
                    <div className="p-5">
                       <div className="flex justify-between items-start mb-4">
                          <div className="flex gap-3">
                             <div 
                               onClick={() => navigate(`/profile/${post.user?.id || post.userId}`)}
                               className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/10 cursor-pointer hover:ring-2 hover:ring-[#0057b7] transition-all"
                             >
                                <img src={post.user?.avatarUrl || post.user?.avatar || post.authorAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.user?.fullName || post.authorName || 'User')}&background=0057b7&color=fff`} alt="Author" className="w-full h-full object-cover" />
                             </div>
                             <div onClick={() => navigate(`/profile/${post.user?.id || post.userId}`)}>
                                <h4 className="font-bold text-[13px] text-slate-900 dark:text-white hover:text-[#0057b7] cursor-pointer transition-colors">{post.user?.fullName || post.authorName || 'User'}</h4>
                                <p className="text-[11px] font-semibold text-slate-500">{post.user?.profile?.headline || post.authorTitle || 'Professional'}</p>
                             </div>
                          </div>
                          <div className="flex items-center gap-3 relative">
                            {((post.user?.id && String(post.user?.id) === String(user?.id)) || (post.authorName === user?.fullName) || String(post.userId) === String(user?.id) || post.user?.fullName === user?.fullName) && (
                              <button 
                                onClick={() => handleDeletePost(post.id)}
                                className="text-slate-400 hover:text-red-500 transition-colors hidden sm:block"
                                title="Delete Post"
                              >
                                <X className="w-5 h-5" />
                              </button>
                            )}
                            <button 
                              onClick={() => setOpenMenuId(openMenuId === post.id ? null : post.id)}
                              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            >
                              <MoreHorizontal className="w-5 h-5" />
                            </button>
                            
                            {openMenuId === post.id && (
                              <div className="absolute right-0 top-8 w-40 bg-white dark:bg-[#1e293b] rounded-xl shadow-lg border border-slate-200 dark:border-white/10 z-10 py-2">
                                <button
                                  onClick={() => {
                                    handleDeletePost(post.id);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-slate-50 dark:hover:bg-white/5 font-semibold flex items-center gap-2"
                                >
                                  <X className="w-4 h-4" /> Delete Post
                                </button>
                              </div>
                            )}
                          </div>
                       </div>
                       
                       <p className="text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed font-medium mb-4">
                          {post.content}
                       </p>

                       {(post.imageUrl || post.image) && (
                          <div className="w-full max-h-96 rounded-xl mb-4 overflow-hidden border border-slate-200 dark:border-white/5 flex items-center justify-center bg-slate-50 dark:bg-[#0f172a]">
                             <img src={post.imageUrl || post.image} alt="Post media" className="w-full h-full object-contain max-h-96" />
                          </div>
                       )}

                       <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-3 px-1">
                          <span>{post.likesCount || post._count?.likes || post.likes?.length || 0} Likes</span>
                          <span>{post.commentsCount || post._count?.comments || post.comments?.length || 0} Comments</span>
                       </div>

                       <div className="flex items-center pt-2 border-t border-slate-100 dark:border-white/10 relative">
                           <div className="flex gap-1 w-full">
                              <button 
                                onClick={() => handleLike(post.id)} 
                                className={`flex-1 flex items-center justify-center gap-2 transition-all duration-300 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5 ${post.isLiked ? 'text-[#0057b7] dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`}
                              >
                                 <ThumbsUp className={`w-4 h-4 transition-all ${post.isLiked ? 'fill-[#0057b7] dark:fill-blue-400 scale-110' : ''}`} />
                                 <span className="text-xs font-bold">{t.dashboard.feed.like}</span>
                              </button>

                              <button 
                                onClick={() => setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id)}
                                className={`flex-1 flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-white/5 transition-all duration-300 py-2.5 rounded-lg ${activeCommentPostId === post.id ? 'text-[#0057b7] dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`}
                              >
                                 <MessageCircle className="w-4 h-4" /> 
                                 <span className="text-xs font-bold">{t.dashboard.feed.comment}</span>
                              </button>

                              <button 
                                onClick={() => openShareModal(post)}
                                className="flex-1 flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-white/5 transition-all duration-300 py-2.5 rounded-lg relative"
                              >
                                 <Share2 className="w-4 h-4" /> 
                                 <span className="text-xs font-bold">{t.dashboard.feed.share}</span>
                              </button>
                           </div>
                           {/* Share Toast */}
                           {shareToast === post.id && (
                             <div className="absolute -top-8 right-0 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg animate-fade-in">
                               ✓ Link copied!
                             </div>
                           )}
                        </div>

                       <AnimatePresence>
                          {activeCommentPostId === post.id && (
                             <motion.div 
                                initial={{ height: 0, opacity: 0 }} 
                                animate={{ height: 'auto', opacity: 1 }} 
                                exit={{ height: 0, opacity: 0 }}
                                className="mt-4 pt-4 border-t border-slate-100 dark:border-white/10 space-y-6"
                             >
                                {/* Comments List */}
                                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                                   {post.comments && post.comments.length > 0 ? (
                                      post.comments.map((comment: any) => {
                                          const commentAuthor = comment.user?.fullName || comment.authorName || comment.author?.fullName || 'User';
                                          const commentAvatar = comment.user?.avatarUrl || comment.user?.avatar || null;
                                          return (
                                          <div key={comment.id} className="flex gap-3 group relative">
                                             <div className="w-8 h-8 rounded-full flex-shrink-0 overflow-hidden border border-slate-200 dark:border-white/10">
                                                <img 
                                                  src={commentAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(commentAuthor)}&background=0057b7&color=fff`} 
                                                  alt={commentAuthor} 
                                                  className="w-full h-full object-cover"
                                                />
                                             </div>
                                             <div className="flex-1 bg-slate-50 dark:bg-[#1e293b] rounded-2xl p-4 border border-slate-100 dark:border-white/5 shadow-sm">
                                                <div className="flex justify-between items-center mb-2">
                                                   <span className="text-xs font-bold text-slate-900 dark:text-white">{commentAuthor}</span>
                                                   <div className="flex items-center gap-2">
                                                       <span className="text-[10px] font-bold text-slate-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                                                       {((comment.userId && comment.userId === user?.id) || (comment.authorName === user?.fullName) || comment.isOptimistic) && (
                                                         <button 
                                                           onClick={() => handleDeleteComment(post.id, comment.id)} 
                                                           className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                                           title="Delete Comment"
                                                         >
                                                           <X className="w-4 h-4" />
                                                         </button>
                                                       )}
                                                   </div>
                                                </div>
                                                <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{comment.content}</p>
                                             </div>
                                          </div>
                                          );
                                       })
                                   ) : (
                                       <div className="text-center py-4 text-sm font-medium text-slate-400">
                                          {t.dashboard.feed.noComments || "No comments yet."}
                                       </div>
                                   )}
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-white/10">
                                   <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-white/10">
                                      <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || 'User')}&background=random`} alt="User" className="w-full h-full object-cover" />
                                   </div>
                                   <div className="flex-1 space-y-3">
                                      <textarea 
                                         value={commentContent}
                                         onChange={(e) => setCommentContent(e.target.value)}
                                          placeholder={t.dashboard.feed.placeholder}
                                         className="w-full bg-[#f8fafc] dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-3 px-5 text-sm font-medium focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white transition-all resize-none min-h-[80px] outline-none"
                                      />
                                      <div className="flex justify-end">
                                         <button 
                                            onClick={() => handleAddComment(post.id)}
                                            disabled={isSubmittingComment || !commentContent.trim()}
                                            className="bg-[#0057b7] hover:bg-blue-700 text-white px-6 py-2 rounded-full font-black text-xs shadow-lg shadow-blue-500/20 disabled:opacity-50 transition-colors"
                                         >
                                             {isSubmittingComment ? t.dashboard.feed.posting : t.dashboard.feed.comment}
                                         </button>
                                      </div>
                                   </div>
                                </div>
                             </motion.div>
                          )}
                       </AnimatePresence>
                    </div>
                  </motion.div>
                ))
              )}
          </div>
        </main>

        {/* Column 4: Right Sidebar */}
        <aside className="flex flex-col gap-6">
          {/* Network Growth */}
          <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] p-5 border border-slate-200 dark:border-white/10 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{t.dashboard.sidebar.growth}</h3>
            
            <div className="space-y-4">
              {/* Person 1 */}
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="David" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors">David Chen</h4>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">PRODUCT MANAGER</p>
                  </div>
                </div>
                <button className="text-[#0057b7] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-full transition-colors">
                  <UserPlus className="w-4 h-4" />
                </button>
              </div>

              {/* Person 2 */}
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" alt="Elena" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors">Elena Rodriguez</h4>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">CREATIVE LEAD</p>
                  </div>
                </div>
                <button className="text-[#0057b7] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-full transition-colors">
                  <UserPlus className="w-4 h-4" />
                </button>
              </div>

              {/* Person 3 */}
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" alt="Marcus" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-900 dark:text-white group-hover:text-[#0057b7] transition-colors">Marcus Thorne</h4>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">VP OF SALES</p>
                  </div>
                </div>
                <button className="text-[#0057b7] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded-full transition-colors">
                  <UserPlus className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <button className="w-full mt-4 text-[11px] font-bold text-[#0057b7] hover:underline">
                {t.dashboard.sidebar.more}
            </button>
          </div>

          {/* Trending Roles */}
          <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] p-5 border border-slate-200 dark:border-white/10 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{t.dashboard.sidebar.trending}</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                 <h5 className="text-[13px] font-bold text-slate-900 dark:text-white cursor-pointer hover:text-[#0057b7]">Design Systems Architect</h5>
                 <p className="text-[10px] text-slate-500">84 {t.dashboard.sidebar.openings}</p>
              </div>
              <div>
                 <h5 className="text-[13px] font-bold text-slate-900 dark:text-white cursor-pointer hover:text-[#0057b7]">Growth Marketing Lead</h5>
                 <p className="text-[10px] text-slate-500">145 {t.dashboard.sidebar.openings}</p>
              </div>
              <div>
                 <h5 className="text-[13px] font-bold text-slate-900 dark:text-white cursor-pointer hover:text-[#0057b7]">Solidity Engineer</h5>
                 <p className="text-[10px] text-slate-500">32 {t.dashboard.sidebar.openings}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
               <span className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-md">REACT</span>
               <span className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-md">LEADERSHIP</span>
               <span className="px-3 py-1.5 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-md">SALES</span>
            </div>
          </div>
        </aside>

      </div>
    </div>
  </div>
      {/* ===== SHARE MODAL ===== */}
      <AnimatePresence>
        {shareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
            onClick={() => setShareModal(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-white dark:bg-[#1e293b] rounded-3xl shadow-2xl w-full max-w-md p-6 relative"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Share Post</h3>
                <button onClick={() => setShareModal(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-3 mb-4 flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-[#0057b7] flex items-center justify-center text-white text-xs font-black shrink-0">
                  {(shareModal.authorName || shareModal.user?.fullName || 'U').charAt(0).toUpperCase()}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 font-medium line-clamp-2">{shareModal.content}</p>
              </div>

              <button
                onClick={() => handleCopyLink(shareModal.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all mb-4 font-bold text-sm ${
                  copyDone
                    ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600'
                    : 'border-slate-200 dark:border-white/10 hover:border-[#0057b7] text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${copyDone ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-slate-100 dark:bg-white/10'}`}>
                  <Share2 className="w-4 h-4" />
                </div>
                {copyDone ? '✓ Link copied to clipboard!' : 'Copy link'}
              </button>

              <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Send to someone</p>
              <input
                type="text"
                placeholder="Search conversations..."
                value={shareSearch}
                onChange={e => setShareSearch(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-[#0057b7]/20 dark:text-white mb-3"
              />

              <div className="space-y-1 max-h-52 overflow-y-auto">
                {shareConvs.length === 0 ? (
                  <p className="text-center text-sm text-slate-400 py-6">No conversations yet. Start a conversation first.</p>
                ) : shareConvs
                  .filter((c) => {
                    const name = c.participantName || c.otherUser?.fullName || c.otherUser?.full_name || c.participant?.fullName || c.title || '';
                    return name.toLowerCase().includes(shareSearch.toLowerCase());
                  })
                  .map((conv) => {
                    const name = conv.participantName || conv.otherUser?.fullName || conv.otherUser?.full_name || conv.participant?.fullName || conv.title || 'Unknown';
                    const avatar = conv.participantAvatar || conv.otherUser?.avatarUrl || conv.otherUser?.avatar || null;
                    const isSent = shareSent === conv.id;
                    return (
                      <button
                        key={conv.id}
                        onClick={() => {
                          setShareSent(conv.id);
                          setTimeout(() => {
                            setShareModal(null);
                            navigate('/messages');
                          }, 1200);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${isSent ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'hover:bg-slate-50 dark:hover:bg-white/5'}`}
                      >
                        <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-[#0057b7] flex items-center justify-center">
                          {avatar
                            ? <img src={avatar} alt={name} className="w-full h-full object-cover" />
                            : <span className="text-white text-sm font-black">{name.charAt(0).toUpperCase()}</span>
                          }
                        </div>
                        <span className="flex-1 text-sm font-bold text-slate-700 dark:text-slate-300 text-left">{name}</span>
                        {isSent
                          ? <span className="text-xs font-bold text-emerald-500">✓ Sent</span>
                          : <span className="text-xs font-bold text-[#0057b7]">Send</span>
                        }
                      </button>
                    );
                  })
                }
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;