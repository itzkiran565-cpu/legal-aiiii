import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen overflow-x-hidden bg-offwhite-100">
      <div className="mesh-bg" />
      {/* Desktop sidebar - hidden on mobile */}
      <div className="hidden md:block fixed left-0 top-0 h-screen z-20">
        <Sidebar />
      </div>
      <main className="flex-1 flex flex-col overflow-hidden relative md:ml-72">
        <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <Outlet />
        </div>
        {/* Mobile bottom navigation - hidden on desktop */}
        <MobileNav />
      </main>
    </div>
  );
}
