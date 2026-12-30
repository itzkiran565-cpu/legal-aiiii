import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../context/TranslationContext';

// User navigation items
const userNavItems = [
  { path: '/dashboard', label: 'User Dashboard' },
  { path: '/documents', label: 'Upload Document' },
  { path: '/generator', label: 'Document Generator' },
  { path: '/compliance', label: 'Risk & Compliance' },
  { path: '/case-law', label: 'Case Law Search' },
  { path: '/negotiation', label: 'Negotiation & Verify' },
  { path: '/voice-studio', label: 'Voice Legal Studio' },
  { path: '/chat', label: 'AI Chat' },
  { path: '/next-steps', label: 'Next Step Suggestions' },
  { path: '/lawyers', label: 'Users List' },
  { path: '/profile', label: 'Profile' },
  { path: '/settings', label: 'Settings' },
];

// Lawyer navigation items
const lawyerNavItems = [
  { path: '/cases', label: 'Case Management' },
  { path: '/clients', label: 'Client Queries' },
  { path: '/analysis', label: 'Case Analysis' },
  { path: '/compliance', label: 'Risk & Compliance' },
  { path: '/case-law', label: 'Case Law Search' },
  { path: '/generator', label: 'Document Generator' },
  { path: '/negotiation', label: 'Negotiation & Verify' },
  { path: '/voice-studio', label: 'Voice Legal Studio' },
  { path: '/communication', label: 'Communication' },
  { path: '/analytics', label: 'Analytics / Reports' },
  { path: '/chat', label: 'AI Chat' },
  { path: '/settings', label: 'Settings' },
];

export default function Sidebar() {
  const { t } = useTranslation();
  const { selectedLanguage } = useAppStore();
  const userType = useAppStore(state => state.user?.type);
  const isLawyer = userType === 'lawyer' || userType === 'advocate';
  const location = useLocation();
  const navigate = useNavigate();
  const navRefs = useRef<Array<HTMLButtonElement | null>>([]);
  
  // Get navigation items based on user type
  const navItems = isLawyer ? lawyerNavItems : userNavItems;

  useEffect(() => {
    const currentPath = location.pathname === '/' ? '/dashboard' : location.pathname;
    const activeIndex = navItems.findIndex(item => item.path === currentPath);
    const activeEl = navRefs.current[activeIndex];
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' });
    }
  }, [location.pathname]);

  const langMap: Record<string, string> = {
    en: 'English',
    hi: 'Hindi',
    te: 'Telugu',
    ta: 'Tamil',
    kn: 'Kannada'
  };

  return (
    <aside className="w-72 h-screen bg-offwhite-50 border-r border-slate-200 flex flex-col p-6 shrink-0 z-20 overflow-y-auto overscroll-contain touch-pan-y">
      {/* Logo */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-mint-500 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
          <img src="/favicon.svg" alt="LEGAL AI logo" className="w-8 h-8" />
        </div>
        <div className="font-sans font-bold text-slate-800 leading-tight">
          LEGAL AI
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-3">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/');
          const label = item.path === '/lawyers' ? (isLawyer ? t('My Clients') : t('Find a Lawyer')) : t(item.label);
          
          return (
            <button
              key={item.label}
              ref={el => { navRefs.current[index] = el; }}
              onClick={() => {
                if (item.path.startsWith('/')) navigate(item.path);
              }}
              className={`w-full text-left px-5 py-3.5 rounded-2xl transition-all duration-200 font-medium ${
                isActive
                  ? 'bg-mint-100 border border-mint-200 text-slate-800 shadow-sm'
                  : 'bg-white border border-slate-100 text-slate-600 hover:border-slate-300 hover:shadow-sm shadow-sm'
              }`}
            >
              {label}
            </button>
          );
        })}
      </nav>

      {/* Active Language Box */}
      <div className="mt-8 p-5 bg-white border border-slate-100 shadow-sm rounded-3xl">
        <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
          {t('Active Language')}
        </div>
        <div className="font-semibold text-slate-800 mb-2">
          {langMap[selectedLanguage] || 'English'}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          {t('Language changes now apply across the whole prototype.')}
        </p>
      </div>
    </aside>
  );
}
