import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import AppLayout from './components/Layout/AppLayout';
import { useAppStore } from './store/useAppStore';
import { onAuthChange } from './firebase/authHelpers';
import { TranslationProvider } from './context/TranslationContext';

// Lazy load pages for better performance
const Landing = lazy(() => import('./pages/Landing'));
import Auth from './pages/Auth';
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Chat = lazy(() => import('./pages/Chat'));
const Documents = lazy(() => import('./pages/Documents'));
const Lawyers = lazy(() => import('./pages/Lawyers'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));
const Cases = lazy(() => import('./pages/Cases'));
const Clients = lazy(() => import('./pages/Clients'));
const Analysis = lazy(() => import('./pages/Analysis'));
const AnalysisTools = lazy(() => import('./pages/AnalysisTools'));
const Communication = lazy(() => import('./pages/Communication'));
const Analytics = lazy(() => import('./pages/Analytics'));
const NextSteps = lazy(() => import('./pages/NextSteps'));
const DocumentGenerator = lazy(() => import('./pages/DocumentGenerator'));
const ComplianceRisk = lazy(() => import('./pages/ComplianceRisk'));
const CaseLawSearch = lazy(() => import('./pages/CaseLawSearch'));
const NegotiationAssistant = lazy(() => import('./pages/NegotiationAssistant'));
const VoiceLegalStudio = lazy(() => import('./pages/VoiceLegalStudio'));

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-cyan-500 flex items-center justify-center"
      >
        <Shield size={24} className="text-white" />
      </motion.div>
      <p className="text-slate-500 text-sm">Loading LEGAL AI…</p>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, authLoading } = useAppStore();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-cyan-500 flex items-center justify-center"
        >
          <Shield size={24} className="text-white" />
        </motion.div>
      <p className="text-slate-500 text-sm">Loading LEGAL AI…</p>
      </div>
    );
  }

  return isLoggedIn ? <>{children}</> : <Navigate to="/auth" replace />;
}

export default function App() {
  const { login, logout, setAuthLoading, darkMode, isLoggedIn } = useAppStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    setAuthLoading(true);
    const unsubscribe = onAuthChange(
      (profile) => {
        login(profile.name, profile.email, profile.type, profile.barMembership);
        setAuthLoading(false);
      },
      () => {
        logout();
        setAuthLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return (
    <TranslationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Suspense fallback={<LoadingScreen />}><Landing /></Suspense>} />
          <Route path="/auth" element={<Auth />} />
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Suspense fallback={<LoadingScreen />}><Dashboard /></Suspense>} />
            <Route path="/chat" element={<Suspense fallback={<LoadingScreen />}><Chat /></Suspense>} />
            <Route path="/documents" element={<Suspense fallback={<LoadingScreen />}><Documents /></Suspense>} />
            <Route path="/lawyers" element={<Suspense fallback={<LoadingScreen />}><Lawyers /></Suspense>} />
            <Route path="/cases" element={<Suspense fallback={<LoadingScreen />}><Cases /></Suspense>} />
            <Route path="/clients" element={<Suspense fallback={<LoadingScreen />}><Clients /></Suspense>} />
            <Route path="/analysis" element={<Suspense fallback={<LoadingScreen />}><Analysis /></Suspense>} />
            <Route path="/analysis/tools" element={<Suspense fallback={<LoadingScreen />}><AnalysisTools /></Suspense>} />
            <Route path="/communication" element={<Suspense fallback={<LoadingScreen />}><Communication /></Suspense>} />
            <Route path="/analytics" element={<Suspense fallback={<LoadingScreen />}><Analytics /></Suspense>} />
            <Route path="/profile" element={<Suspense fallback={<LoadingScreen />}><Profile /></Suspense>} />
            <Route path="/settings" element={<Suspense fallback={<LoadingScreen />}><Settings /></Suspense>} />
            <Route path="/next-steps" element={<Suspense fallback={<LoadingScreen />}><NextSteps /></Suspense>} />
            <Route path="/generator" element={<Suspense fallback={<LoadingScreen />}><DocumentGenerator /></Suspense>} />
            <Route path="/compliance" element={<Suspense fallback={<LoadingScreen />}><ComplianceRisk /></Suspense>} />
            <Route path="/case-law" element={<Suspense fallback={<LoadingScreen />}><CaseLawSearch /></Suspense>} />
            <Route path="/negotiation" element={<Suspense fallback={<LoadingScreen />}><NegotiationAssistant /></Suspense>} />
            <Route path="/voice-studio" element={<Suspense fallback={<LoadingScreen />}><VoiceLegalStudio /></Suspense>} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </TranslationProvider>
  );
}
