import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';
import type { Language } from './translations';

type Theme = 'light' | 'dark';

interface User {
  id?: number;
  email: string;
  fullName: string;
  role?: string;
  organizationId?: number;
  avatar?: string;
}

interface Message {
  id: number;
  conversationId: number;
  senderId: number;
  content: string;
  sentAt: string;
}

interface Job {
  id?: number;
  title: string;
  description: string;
  location: string;
  employmentType: string;
  experienceLevel: string;
  salary: string;
  organizationId: number;
  organizationName?: string;
  createdAt?: string;
  matchScore?: number;
}

interface Organization {
  id?: number;
  name: string;
  description: string;
  industry: string;
  location: string;
  website: string;
  logoUrl: string;
  bannerUrl: string;
}

interface JobApplication {
  id?: number;
  jobId: number;
  userId?: number;
  status: string;
  coverLetter: string;
  appliedAt?: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: any;
  token: string | null;
  user: User | null;
  login: (credentials: any) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  
  // Messages
  fetchConversations: () => Promise<any[]>;
  fetchMessages: (conversationId: number) => Promise<Message[]>;
  sendMessage: (conversationId: number, content: string) => Promise<Message>;
  deleteMessage: (id: number) => Promise<void>;
  
  // Jobs
  fetchAllJobs: () => Promise<Job[]>;
  fetchJobsPaged: (params: any) => Promise<{ items: Job[], totalPages: number, totalCount: number }>;
  searchJobs: (title: string, location: string) => Promise<Job[]>;
  fetchJobById: (id: number) => Promise<Job>;
  fetchJobsByOrg: (orgId: number) => Promise<Job[]>;
  createJob: (jobData: any) => Promise<Job>;
  updateJob: (id: number, jobData: any) => Promise<Job>;
  deleteJob: (id: number) => Promise<void>;
  
  // Organizations
  fetchOrganizations: () => Promise<Organization[]>;
  fetchMyOrganization: () => Promise<Organization>;
  fetchOrganizationById: (id: number) => Promise<Organization>;
  createOrganization: (orgData: any) => Promise<Organization>;
  updateOrganization: (id: number, orgData: any) => Promise<Organization>;
  
  // Organization Members
  fetchMembers: (orgId: number) => Promise<any[]>;
  
  // Job Applications
  fetchApplicationsByUser: (userId: number) => Promise<JobApplication[]>;
  fetchApplicationsByJob: (jobId: number) => Promise<JobApplication[]>;
  applyToJob: (jobId: number, coverLetter: string) => Promise<JobApplication>;
  updateApplicationStatus: (id: number, status: string) => Promise<JobApplication>;
  deleteApplication: (id: number) => Promise<void>;
  
  // Job Matching & AI
  fetchRecommendedJobs: (userId: number) => Promise<Job[]>;
  fetchMatchExplanation: (userId: number, jobId: number) => Promise<any>;
  analyzeCv: (file: File) => Promise<any>;
  fetchSkillGap: (userId: number, jobId: number) => Promise<any>;
  askAi: (question: string) => Promise<any>;
  
  // Upload
  uploadPhoto: (file: File) => Promise<{ url: string }>;

  // User
  fetchUserDirectory: () => Promise<any[]>;
  fetchCurrentUser: () => Promise<any>;
  updateUser: (id: number, data: any) => Promise<any>;

  // Conversations
  createConversation: (participantId: number) => Promise<any>;
  deleteConversation: (id: number) => Promise<void>;

  // Connections
  fetchMyConnections: () => Promise<any[]>;
  fetchPendingConnections: () => Promise<any[]>;
  respondToConnection: (id: number, status: string) => Promise<void>;
  sendConnectionRequest: (userId: number) => Promise<void>;
  deleteConnection: (id: number) => Promise<void>;

  // Feed
  fetchFeed: () => Promise<any[]>;
  createPost: (postData: { content: string, imageUrl?: string }) => Promise<any>;
  likePost: (postId: number) => Promise<any>;
  addComment: (postId: number, content: string) => Promise<any>;
  deletePost: (id: number) => Promise<void>;
  fetchPostComments: (postId: number) => Promise<any[]>;
  deleteComment: (postId: number, commentId: number) => Promise<void>;

  // Profile
  fetchProfile: (userId: number) => Promise<any>;
  createProfile: (data: any) => Promise<any>;
  updateProfile: (id: number, data: any) => Promise<any>;

  // Notifications
  fetchNotifications: (userId: number) => Promise<any[]>;
  markNotificationRead: (id: number) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  deleteNotification: (id: number) => Promise<void>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

// When VITE_API_URL is empty, all requests go through the Vite proxy (no CORS)
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('lang') as Language) || 'en';
  });
  
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'dark';
  });

  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const login = async (credentials: any) => {
    try {
      console.log('Attempting login with:', credentials.email);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      
      let response: Response;
      try {
        response = await fetch(`${API_BASE}/api/Auth/login`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'accept': '*/*'
          },
          body: JSON.stringify({ email: credentials.email, password: credentials.password }),
          signal: controller.signal,
        });
      } catch (fetchErr: any) {
        clearTimeout(timeoutId);
        if (fetchErr.name === 'AbortError') {
          throw new Error('Server is not responding. Please try again later.');
        }
        throw new Error('Cannot connect to server. Please check your internet connection.');
      }
      clearTimeout(timeoutId);

      const text = await response.text();
      console.log('Login raw response:', text);
      console.log('Login status:', response.status);

      if (!response.ok) {
        let errMsg = text;
        try {
          const errData = JSON.parse(text);
          errMsg = errData.message || errData.title || errData.error || text;
        } catch (_) {}
        throw new Error(errMsg || 'Invalid email or password');
      }

      let data: any;
      try {
        data = JSON.parse(text);
      } catch (_) {
        data = text;
      }

      console.log('Login parsed data:', data);

      let authToken: string | null = null;
      if (typeof data === 'string' && data.length > 20) {
        authToken = data;
      } else if (data) {
        authToken = 
          data.token ||
          data.accessToken ||
          data.access_token ||
          data.jwt ||
          data.jwtToken ||
          data.bearerToken ||
          (data.data && typeof data.data === 'string' ? data.data : null) ||
          (data.data && data.data.token) ||
          (data.data && data.data.accessToken) ||
          (data.result && data.result.token) ||
          null;
      }

      if (!authToken || typeof authToken !== 'string') {
        console.error('Token not found in response:', data);
        throw new Error('Login succeeded but no token was returned.');
      }

      setToken(authToken);
      localStorage.setItem('token', authToken);

      const userData = 
        (data && data.user) ||
        (data && data.data && data.data.user) ||
        (data && data.result && data.result.user) ||
        { email: credentials.email, fullName: credentials.email.split('@')[0] };

      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      console.log('Login successful!');
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (userData: any) => {
    try {
      const payload = {
        fullName: userData.fullName,
        email: userData.email,
        phoneNumber: userData.phoneNumber || '',
        password: userData.password,
        role: userData.role || 'Candidate',
      };
      console.log('Registering with payload:', payload);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      let response: Response;
      try {
        response = await fetch(`${API_BASE}/api/Auth/register`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'accept': '*/*'
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      } catch (fetchErr: any) {
        clearTimeout(timeoutId);
        if (fetchErr.name === 'AbortError') {
          throw new Error('Server is not responding. Please try again later.');
        }
        throw new Error('Cannot connect to server. Please check your internet connection.');
      }
      clearTimeout(timeoutId);


      const text = await response.text();
      console.log('Register raw response:', text);
      console.log('Register status:', response.status);

      if (!response.ok) {
        let errMsg = text;
        try {
          const errData = JSON.parse(text);
          errMsg = errData.message || errData.title || errData.error || text;
        } catch (_) {}
        throw new Error(errMsg || 'Registration failed');
      }

      // If 201 with no body, registration is done — redirect to login
      if (!text || text.trim() === '') {
        console.log('Registration successful (no token returned). Please login.');
        return; // navigate to /home is handled in component; user must login
      }

      let data: any;
      try {
        data = JSON.parse(text);
      } catch (_) {
        data = text;
      }

      console.log('Register parsed data:', data);

      // Try to extract token if returned after registration
      let authToken: string | null = null;
      if (typeof data === 'string' && data.length > 20) {
        authToken = data;
      } else if (data) {
        authToken =
          data.token ||
          data.accessToken ||
          data.access_token ||
          (data.data && typeof data.data === 'string' ? data.data : null) ||
          (data.data && data.data.token) ||
          null;
      }

      if (authToken && typeof authToken === 'string') {
        setToken(authToken);
        localStorage.setItem('token', authToken);
        const userInfo = (data && data.user) || { email: userData.email, fullName: userData.fullName };
        setUser(userInfo);
        localStorage.setItem('user', JSON.stringify(userInfo));
        console.log('Register: token saved automatically.');
      } else {
        console.log('Register: no token in response, user should login manually.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const apiFetch = async (endpoint: string, options: any = {}) => {
    const currentToken = token || localStorage.getItem('token');
    
    const headers: any = {
      'accept': 'application/json',
      ...options.headers,
    };

    if (currentToken) {
      headers['Authorization'] = `Bearer ${currentToken}`;
    }

    if (options.body && !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
      });

      if (response.status === 401) {
        logout();
        throw new Error('Session expired. Please login again.');
      }

      if (response.status === 204) return null;

      const text = await response.text();
      let data: any;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = text;
      }

      if (!response.ok) {
        const errorMsg = data?.message || data?.title || data?.error || `API Error ${response.status}: ${text?.slice(0, 200)}`;
        console.error(`[apiFetch] ${options.method || 'GET'} ${endpoint} → ${response.status}:`, data);
        throw new Error(errorMsg);
      }

      return data;
    } catch (error: any) {
      if (!error.message?.startsWith('API Error') && !error.message?.startsWith('Session')) {
        console.error(`[apiFetch] Network error [${endpoint}]:`, error.message);
      }
      throw error;
    }
  };

  // Messages
  const fetchConversations = async () => {
    const result = await apiFetch('/api/Conversation');
    return result?.data || result || [];
  };

  const fetchMessages = async (conversationId: number) => {
    const result = await apiFetch(`/api/Message/by-conversation/${conversationId}`);
    return result?.data || result || [];
  };

  const sendMessage = async (conversationId: number, content: string) => {
    try {
      const result = await apiFetch('/api/Message', {
        method: 'POST',
        body: { conversationId, content }
      });
      return result?.data || result;
    } catch (err: any) {
      console.error('sendMessage failed:', err?.message || err);
      throw err;
    }
  };

  const deleteMessage = async (id: number) => {
    await apiFetch(`/api/Message/${id}`, { method: 'DELETE' });
  };

  // Jobs
  const fetchAllJobs = async () => {
    const result = await apiFetch('/api/Job');
    return result?.data || result || [];
  };

  const fetchJobsPaged = async (params: any) => {
    // Standardize params to lowercase as required by Swagger
    const standardizedParams: any = {};
    if (params.pageNumber) standardizedParams.pageNumber = params.pageNumber;
    if (params.pageSize) standardizedParams.pageSize = params.pageSize;
    
    // Title and Location are REQUIRED by Swagger for /api/Job/paged
    standardizedParams.title = params.title || '';
    standardizedParams.location = params.location || '';
    
    // Add other filters if present
    if (params.jobType) standardizedParams.jobType = params.jobType;
    if (params.experienceLevel) standardizedParams.experienceLevel = params.experienceLevel;

    const query = new URLSearchParams(standardizedParams).toString();
    const result = await apiFetch(`/api/Job/paged?${query}`);
    return result?.data || result;
  };

  const searchJobs = async (title: string, location: string) => {
    const result = await apiFetch(`/api/Job/search?title=${encodeURIComponent(title || '')}&location=${encodeURIComponent(location || '')}`);
    return result?.data || result || [];
  };

  const fetchJobById = async (id: number) => {
    const result = await apiFetch(`/api/Job/${id}`);
    return result?.data || result;
  };

  const fetchJobsByOrg = async (orgId: number) => {
    const result = await apiFetch(`/api/Job/by-organization/${orgId}`);
    return result?.data || result || [];
  };

  const createJob = async (jobData: any) => {
    const result = await apiFetch('/api/Job', {
      method: 'POST',
      body: jobData
    });
    return result?.data || result;
  };

  const updateJob = async (id: number, jobData: any) => {
    const result = await apiFetch(`/api/Job/${id}`, {
      method: 'PUT',
      body: jobData
    });
    return result?.data || result;
  };

  const deleteJob = async (id: number) => {
    await apiFetch(`/api/Job/${id}`, { method: 'DELETE' });
  };

  // Organizations
  const fetchOrganizations = async () => {
    const result = await apiFetch('/api/Organization');
    return result?.data || result || [];
  };

  const fetchMyOrganization = async () => {
    const result = await apiFetch('/api/Organization/mine');
    return result?.data || result;
  };

  const fetchOrganizationById = async (id: number) => {
    const result = await apiFetch(`/api/Organization/${id}`);
    return result?.data || result;
  };

  const createOrganization = async (orgData: any) => {
    const result = await apiFetch('/api/Organization', {
      method: 'POST',
      body: orgData
    });
    return result?.data || result;
  };

  const updateOrganization = async (id: number, orgData: any) => {
    const result = await apiFetch(`/api/Organization/${id}`, {
      method: 'PUT',
      body: orgData
    });
    return result?.data || result;
  };

  // Organization Members
  const fetchMembers = async (orgId: number) => {
    const result = await apiFetch(`/api/OrganizationMember/by-organization/${orgId}`);
    return result?.data || result || [];
  };

  // Job Applications
  const fetchApplicationsByUser = async (userId: number) => {
    const result = await apiFetch(`/api/JobApplication/by-user/${userId}`);
    return result?.data || result || [];
  };

  const fetchApplicationsByJob = async (jobId: number) => {
    const result = await apiFetch(`/api/JobApplication/by-job/${jobId}`);
    return result?.data || result || [];
  };

  const applyToJob = async (jobId: number, coverLetter: string) => {
    const result = await apiFetch('/api/JobApplication', {
      method: 'POST',
      body: { jobId, coverLetter }
    });
    return result?.data || result;
  };

  const updateApplicationStatus = async (id: number, status: string) => {
    const result = await apiFetch(`/api/JobApplication/${id}/status`, {
      method: 'PATCH',
      body: { status }
    });
    return result?.data || result;
  };

  const deleteApplication = async (id: number) => {
    await apiFetch(`/api/JobApplication/${id}`, { method: 'DELETE' });
  };

  // Job Matching
  const fetchRecommendedJobs = async (userId: number) => {
    const result = await apiFetch(`/api/JobMatching/recommended-jobs/${userId}`);
    return result?.data || result || [];
  };

  const fetchMatchExplanation = async (userId: number, jobId: number) => {
    const result = await apiFetch(`/api/JobMatching/match-explanation/${userId}/${jobId}`);
    return result?.data || result;
  };

  const analyzeCv = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const result = await apiFetch('/api/Ai/analyze-cv', {
      method: 'POST',
      body: formData
    });
    return result?.data || result;
  };

  const fetchSkillGap = async (userId: number, jobId: number) => {
    const result = await apiFetch(`/api/Ai/skill-gap/${userId}/${jobId}`);
    return result?.data || result;
  };

  const askAi = async (question: string) => {
    const result = await apiFetch('/api/Ai/ask', {
      method: 'POST',
      body: { question }
    });
    return result?.data || result;
  };

  // Upload
  const uploadPhoto = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const result = await apiFetch('/api/Upload/photo', {
      method: 'POST',
      body: formData
    });
    return result?.data || result;
  };

  const fetchUserDirectory = async () => {
    const result = await apiFetch('/api/User/directory');
    return result?.data || result || [];
  };

  const createConversation = async (participantId: number) => {
    const result = await apiFetch('/api/Conversation', {
      method: 'POST',
      body: { participantId, otherUserId: participantId }
    });
    return result?.data || result;
  };

  // Connections
  const fetchMyConnections = async () => {
    const result = await apiFetch('/api/Connection/my');
    return result?.data || result || [];
  };

  const fetchPendingConnections = async () => {
    const result = await apiFetch('/api/Connection/pending');
    return result?.data || result || [];
  };

  const respondToConnection = async (id: number, status: string) => {
    await apiFetch(`/api/Connection/${id}/respond`, {
      method: 'PUT',
      body: { status }
    });
  };

  const sendConnectionRequest = async (userId: number) => {
    await apiFetch(`/api/Connection/send/${userId}`, {
      method: 'POST'
    });
  };

  const fetchFeed = async () => {
    const result = await apiFetch('/api/Post/feed');
    return result?.data || result || [];
  };

  const createPost = async (postData: { content: string, imageUrl?: string }) => {
    const result = await apiFetch('/api/Post', {
      method: 'POST',
      body: postData
    });
    return result?.data || result;
  };

  const likePost = async (postId: number) => {
    const result = await apiFetch(`/api/Post/${postId}/like`, {
      method: 'POST'
    });
    return result?.data || result;
  };

  const addComment = async (postId: number, content: string) => {
    const result = await apiFetch(`/api/Post/${postId}/comments`, {
      method: 'POST',
      body: { content }
    });
    return result?.data || result;
  };

  const deletePost = async (id: number) => {
    await apiFetch(`/api/Post/${id}`, { method: 'DELETE' });
  };

  const fetchPostComments = async (postId: number) => {
    const result = await apiFetch(`/api/Post/${postId}/comments`);
    return result?.data || result || [];
  };

  const deleteComment = async (postId: number, commentId: number) => {
    await apiFetch(`/api/Post/${postId}/comments/${commentId}`, { method: 'DELETE' });
  };

  // User
  const fetchCurrentUser = async () => {
    const result = await apiFetch('/api/User/me');
    return result?.data || result;
  };

  const updateUser = async (id: number, data: any) => {
    const result = await apiFetch(`/api/User/${id}`, { method: 'PATCH', body: data });
    return result?.data || result;
  };

  // Conversations
  const deleteConversation = async (id: number) => {
    await apiFetch(`/api/Conversation/${id}`, { method: 'DELETE' });
  };

  // Connections
  const deleteConnection = async (id: number) => {
    await apiFetch(`/api/Connection/${id}`, { method: 'DELETE' });
  };

  // Profile
  const fetchProfile = async (userId: number) => {
    const result = await apiFetch(`/api/Profile/by-user/${userId}`);
    return result?.data || result;
  };

  const createProfile = async (data: any) => {
    const result = await apiFetch('/api/Profile', { method: 'POST', body: data });
    return result?.data || result;
  };

  const updateProfile = async (id: number, data: any) => {
    const result = await apiFetch(`/api/Profile/${id}`, { method: 'PUT', body: data });
    return result?.data || result;
  };

  // Notifications
  const fetchNotifications = async (userId: number) => {
    const result = await apiFetch(`/api/Notification/by-user/${userId}`);
    return result?.data || result || [];
  };

  const markNotificationRead = async (id: number) => {
    await apiFetch(`/api/Notification/${id}/read`, { method: 'PATCH' });
  };

  const markAllNotificationsRead = async () => {
    await apiFetch('/api/Notification/read-all', { method: 'POST' });
  };

  const deleteNotification = async (id: number) => {
    await apiFetch(`/api/Notification/${id}`, { method: 'DELETE' });
  };

  const t = translations[language];

  return (
    <AppContext.Provider value={{ 
      language, setLanguage, theme, toggleTheme, t, 
      token, user, login, register, logout,
      isAuthenticated: !!token,
      // Connections
      fetchMyConnections, fetchPendingConnections, respondToConnection,
      sendConnectionRequest, deleteConnection,
      // User
      fetchUserDirectory, fetchCurrentUser, updateUser,
      // Conversations
      createConversation, deleteConversation,
      // Feed
      fetchFeed, createPost, likePost, addComment,
      deletePost, fetchPostComments, deleteComment,
      // Members
      fetchMembers,
      // Messages
      fetchConversations, fetchMessages, sendMessage, deleteMessage,
      // Jobs
      fetchAllJobs, fetchJobsPaged, searchJobs, fetchJobById,
      fetchJobsByOrg, createJob, updateJob, deleteJob,
      // Orgs
      fetchOrganizations, fetchMyOrganization, fetchOrganizationById,
      createOrganization, updateOrganization,
      // Applications
      fetchApplicationsByUser, fetchApplicationsByJob, applyToJob,
      updateApplicationStatus, deleteApplication,
      // AI & Matching
      fetchRecommendedJobs, fetchMatchExplanation, analyzeCv, fetchSkillGap, askAi,
      // Upload
      uploadPhoto,
      // Profile
      fetchProfile, createProfile, updateProfile,
      // Notifications
      fetchNotifications, markNotificationRead, markAllNotificationsRead, deleteNotification,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
