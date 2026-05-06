import { useAppStore } from '../../store/useAppStore';
import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, LogOut } from 'lucide-react';
import { LANGUAGES } from '../../data/demoData';
import { useTranslation } from '../../context/TranslationContext';
import { signOutUser } from '../../firebase/authHelpers';

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title }: TopbarProps) {
  const { selectedLanguage, setLanguage } = useAppStore();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find(l => l.code === selectedLanguage);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowLangDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (code: string) => {
    setLanguage(code);
    setShowLangDropdown(false);
  };

  const handleBack = () => {
    const historyIndex = window.history.state?.idx ?? 0;

    if (historyIndex > 1) {
      navigate(-1);
    } else {
      navigate('/dashboard');
    }
  };

  const handleLogout = async () => {
    try {
      await signOutUser();
      navigate('/auth');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center justify-between px-4 md:px-8 py-6 md:py-10 bg-offwhite-100">
      <div>
        <h1 className="text-3xl md:text-5xl font-serif text-slate-900 leading-tight">
          {title}
        </h1>
      </div>

      {/* Floating Toolbar Pill */}
      <div className="flex flex-wrap items-center justify-start sm:justify-center gap-1 sm:gap-2 bg-white border border-slate-100 shadow-sm rounded-2xl sm:rounded-full px-2 py-2 w-full md:w-auto">
        <button 
          onClick={handleBack}
          className="px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-full font-medium transition-colors text-sm shrink-0"
        >
          {t('Back')}
        </button>
        <div className="hidden sm:block w-px h-4 bg-slate-200 mx-1" />
        
        {/* Custom Language Dropdown */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button 
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-full font-medium transition-colors text-sm"
          >
            <Globe size={16} />
            <span>{currentLang?.nativeName || 'English'}</span>
            <ChevronDown size={14} className={`transition-transform ${showLangDropdown ? 'rotate-180' : ''}`} />
          </button>
          
          {showLangDropdown && (
            <div className="absolute right-auto left-0 sm:left-auto sm:right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden transform origin-top">
              <div className="py-1 max-h-[60vh] overflow-y-auto">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors ${
                      selectedLanguage === lang.code ? 'bg-mint-50 text-mint-700' : 'text-slate-700'
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{lang.nativeName}</span>
                      <span className="text-xs text-slate-500">{lang.name}</span>
                    </div>
                    {selectedLanguage === lang.code && (
                      <span className="ml-auto text-mint-600 text-xs font-bold">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="hidden sm:block w-px h-3 bg-slate-200 mx-1" />
        <button 
          onClick={() => navigate('/profile')}
          className="px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-full font-medium transition-colors text-sm shrink-0"
        >
          {t('Profile')}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-2 text-rose-600 hover:text-white hover:bg-rose-600 rounded-full font-medium transition-colors text-sm shrink-0 ml-auto sm:ml-0"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">{t('Logout')}</span>
        </button>
      </div>
    </header>
  );
}
