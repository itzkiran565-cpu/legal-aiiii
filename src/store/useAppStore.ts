import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEMO_CHAT_HISTORY, DEMO_CASES, DEMO_CLIENTS, DEMO_COMMUNICATIONS } from '../data/demoData';
import type { LawyerCase, Communication } from '../data/demoData';

export interface LawyerClient {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  location: string;
  caseType: string;
  caseStatus: string;
  lastContact: string;
  documents: number;
  nextHearing?: string;
  notes: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AppStore {
  // Auth
  isLoggedIn: boolean;
  authLoading: boolean;
  user: {
    name: string;
    email: string;
    type: 'citizen' | 'lawyer' | 'advocate';
    avatar: string;
    barMembership?: string;
  } | null;
  login: (name: string, email: string, type: string, barMembership?: string) => void;
  logout: () => void;
  setAuthLoading: (val: boolean) => void;

  // Theme
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;

  // Language
  selectedLanguage: string;
  setLanguage: (code: string) => void;

  // Chat
  messages: Message[];
  isTyping: boolean;
  addMessage: (msg: Omit<Message, 'id' | 'timestamp'>) => void;
  setTyping: (val: boolean) => void;
  clearChat: () => void;

  // Sidebar
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => void;

  // App Settings
  settings: {
    pushNotifications: boolean;
    emailAlerts: boolean;
    voiceOutput: boolean;
    twoFactor: boolean;
    analyticsShare: boolean;
  };
  updateSettings: (updates: Partial<AppStore['settings']>) => void;

  // API Key
  apiKey: string;
  setApiKey: (key: string) => void;
  setUser: (user: { name: string; email: string; type: 'citizen' | 'lawyer' | 'advocate'; avatar: string; barMembership?: string } | null) => void;
  updateUser: (updates: Partial<{ name: string; email: string; type: 'citizen' | 'lawyer' | 'advocate'; avatar: string; barMembership?: string }>) => void;

  // Lawyer Features
  cases: LawyerCase[];
  addCase: (newCase: Omit<LawyerCase, 'id'>) => void;
  updateCase: (id: string, updates: Partial<LawyerCase>) => void;
  deleteCase: (id: string) => void;

  clients: LawyerClient[];
  addClient: (newClient: Omit<LawyerClient, 'id'>) => void;
  updateClient: (id: string, updates: Partial<LawyerClient>) => void;
  deleteClient: (id: string) => void;

  communications: Communication[];
  addCommunication: (newComm: Omit<Communication, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      // Auth — starts logged out; Firebase listener sets the real state
      isLoggedIn: false,
      authLoading: true,
      user: null,
      login: (name, email, type, barMembership) => {
        const normalizedType = String(type ?? '').trim().toLowerCase();
        const normalizedUserType = normalizedType === 'lawyer' || normalizedType === 'advocate' ? 'lawyer' : 'citizen';
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        set({
          isLoggedIn: true,
          authLoading: false,
          user: { name, email, type: normalizedUserType, avatar: initials, ...(barMembership ? { barMembership } : {}) },
        });
      },
      logout: () => set({ isLoggedIn: false, user: null, authLoading: false }),
      setAuthLoading: (val) => set({ authLoading: val }),
      setUser: (user) => set({
        user: user
          ? {
              ...user,
              type: user.type === 'lawyer' || user.type === 'advocate' ? 'lawyer' : 'citizen',
            }
          : null,
      }),
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null,
      })),

      darkMode: false,
      setDarkMode: (val) => set({ darkMode: val }),

      selectedLanguage: 'en',
      setLanguage: (code) => set({ selectedLanguage: code }),

      messages: DEMO_CHAT_HISTORY,
      isTyping: false,
      addMessage: (msg) => {
        const newMsg: Message = {
          ...msg,
          id: `msg_${Date.now()}_${Math.random().toString(36).slice(2)}`,
          timestamp: new Date().toISOString(),
        };
        set((state) => ({ messages: [...state.messages, newMsg] }));
      },
      setTyping: (val) => set({ isTyping: val }),
      clearChat: () => set({ messages: [] }),

      sidebarOpen: true,
      setSidebarOpen: (val) => set({ sidebarOpen: val }),

      settings: {
        pushNotifications: true,
        emailAlerts: false,
        voiceOutput: true,
        twoFactor: false,
        analyticsShare: true,
      },
      updateSettings: (updates) => set((state) => ({
        settings: { ...state.settings, ...updates }
      })),

      apiKey: '',
      setApiKey: (key) => set({ apiKey: key }),

      // Lawyer Features Init
      cases: DEMO_CASES,
      addCase: (newCase) => set((state) => ({
        cases: [{ ...newCase, id: `case_${Date.now()}` }, ...state.cases]
      })),
      updateCase: (id, updates) => set((state) => ({
        cases: state.cases.map(c => c.id === id ? { ...c, ...updates, lastUpdated: new Date().toISOString() } : c)
      })),
      deleteCase: (id) => set((state) => ({
        cases: state.cases.filter(c => c.id !== id)
      })),

      clients: DEMO_CLIENTS,
      addClient: (newClient) => set((state) => ({
        clients: [{ ...newClient, id: `client_${Date.now()}` }, ...state.clients]
      })),
      updateClient: (id, updates) => set((state) => ({
        clients: state.clients.map(c => c.id === id ? { ...c, ...updates } : c)
      })),
      deleteClient: (id) => set((state) => ({
        clients: state.clients.filter(c => c.id !== id)
      })),

      communications: DEMO_COMMUNICATIONS,
      addCommunication: (newComm) => set((state) => ({
        communications: [
          { ...newComm, id: `comm_${Date.now()}`, timestamp: new Date().toISOString(), read: false },
          ...state.communications
        ]
      })),
      markAsRead: (id) => set((state) => ({
        communications: state.communications.map(c => c.id === id ? { ...c, read: true } : c)
      })),
    }),
    {
      name: 'legal-ai-store',
      partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        user: state.user,
        darkMode: state.darkMode,
        settings: state.settings,
        selectedLanguage: state.selectedLanguage,
        messages: state.messages,
        apiKey: state.apiKey,
        cases: state.cases,
        clients: state.clients,
        communications: state.communications,
      }),
    }
  )
);
