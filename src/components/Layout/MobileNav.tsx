import { useLocation, useNavigate } from 'react-router-dom';
import { Activity, Home, FileText, MessageSquare, Users, User, Briefcase, BarChart3, Settings, Lightbulb, Mic, ShieldAlert, Scale, Handshake, FilePlus2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

// User mobile navigation items
const userNavItems = [
  { path: '/dashboard', icon: Home, label: 'Home' },
  { path: '/voice-studio', icon: Mic, label: 'Voice' },
  { path: '/documents', icon: FileText, label: 'Docs' },
  { path: '/generator', icon: FilePlus2, label: 'Generator' },
  { path: '/compliance', icon: ShieldAlert, label: 'Risk' },
  { path: '/case-law', icon: Scale, label: 'Case Law' },
  { path: '/negotiation', icon: Handshake, label: 'Negotiate' },
  { path: '/chat', icon: MessageSquare, label: 'Chat' },
  { path: '/next-steps', icon: Lightbulb, label: 'Next Steps' },
  { path: '/lawyers', icon: Users, label: 'Lawyers' },
  { path: '/profile', icon: User, label: 'Profile' },
];

// Lawyer mobile navigation items
const lawyerNavItems = [
  { path: '/cases', icon: Briefcase, label: 'Cases' },
  { path: '/voice-studio', icon: Mic, label: 'Voice' },
  { path: '/compliance', icon: ShieldAlert, label: 'Risk' },
  { path: '/case-law', icon: Scale, label: 'Case Law' },
  { path: '/generator', icon: FilePlus2, label: 'Generator' },
  { path: '/negotiation', icon: Handshake, label: 'Negotiate' },
  { path: '/analysis', icon: Activity, label: 'Analysis' },
  { path: '/clients', icon: Users, label: 'Clients' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/chat', icon: MessageSquare, label: 'Chat' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function MobileNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const userType = useAppStore(state => state.user?.type);
  const isLawyer = userType === 'lawyer' || userType === 'advocate';
  
  // Get navigation items based on user type
  const navItems = isLawyer ? lawyerNavItems : userNavItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-2 z-50 md:hidden safe-area-pb">
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path === '/dashboard' && location.pathname === '/');
          const Icon = item.icon;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all min-w-[64px] shrink-0 ${
                isActive
                  ? 'text-mint-600 bg-mint-50'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
