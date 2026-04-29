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
  fetchFeed: () => Promise<any[]>;
  createPost: (postData: { content: string, imageUrl?: string }) => Promise<any>;
  likePost: (postId: number) => Promise<any>;
  addComment: (postId: number, content: string) => Promise<any>;
  fetchMembers: (orgId: number) => Promise<any[]>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

const API_URL = import.meta.env.VITE_API_URL;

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
        response = await fetch(`${API_URL}/api/Auth/login`, {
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
        response = await fetch(`${API_URL}/api/Auth/register`, {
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

  const fetchFeed = async () => {
    const currentToken = token || localStorage.getItem('token');
    if (!currentToken) throw new Error('No authentication token found');
    
    try {
      const response = await fetch(`${API_URL}/api/Post/feed`, {
        headers: { 
          'Authorization': `Bearer ${currentToken}`,
          'accept': 'application/json'
        },
      });
      
      if (response.status === 401) {
        logout();
        throw new Error('Session expired. Please login again.');
      }
      
      if (!response.ok) throw new Error('Failed to fetch feed');
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Fetch feed error:', error);
      throw error;
    }
  };

  const createPost = async (postData: { content: string, imageUrl?: string }) => {
    const currentToken = token || localStorage.getItem('token');
    if (!currentToken) throw new Error('No authentication token found');

    try {
      console.log('Creating post with token:', currentToken.substring(0, 10) + '...');
      const response = await fetch(`${API_URL}/api/Post`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentToken}`,
          'accept': 'application/json'
        },
        body: JSON.stringify(postData),
      });

      if (response.status === 401) {
        logout();
        throw new Error('Session expired. Please login again.');
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Post failed with status:', response.status, errorText);
        throw new Error('Failed to create post');
      }
      
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Create post error:', error);
      throw error;
    }
  };

  const likePost = async (postId: number) => {
    try {
      const response = await fetch(`${API_URL}/api/Post/${postId}/like`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'accept': 'text/plain'
        },
      });
      if (!response.ok) throw new Error('Failed to like post');
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Like post error:', error);
      throw error;
    }
  };
  const addComment = async (postId: number, content: string) => {
    const currentToken = token || localStorage.getItem('token');
    if (!currentToken) throw new Error('No authentication token found');

    try {
      const response = await fetch(`${API_URL}/api/Post/${postId}/comments`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentToken}`,
          'accept': 'application/json'
        },
        body: JSON.stringify({ content }),
      });
      
      if (response.status === 401) {
        logout();
        throw new Error('Session expired. Please login again.');
      }

      if (!response.ok) throw new Error('Failed to add comment');
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Add comment error:', error);
      throw error;
    }
  };


  const fetchMembers = async (orgId: number) => {
    try {
      const response = await fetch(`${API_URL}/api/OrganizationMember/by-organization/${orgId}`, {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'accept': 'text/plain'
        },
      });
      if (!response.ok) throw new Error('Failed to fetch members');
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Fetch members error:', error);
      throw error;
    }
  };

  const t = translations[language];

  return (
    <AppContext.Provider value={{ 
      language, setLanguage, theme, toggleTheme, t, 
      token, user, login, register, logout,
      isAuthenticated: !!token,
      fetchFeed, createPost, likePost, addComment, fetchMembers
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
