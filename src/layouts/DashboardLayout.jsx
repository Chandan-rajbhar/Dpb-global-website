import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  Bell,
  Bookmark,
  BookOpen,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { useAuth } from '../context/AuthContext';

const SIDEBAR_LINKS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/projects', label: 'Browse Projects', icon: Search },
  { to: '/dashboard/saved', label: 'Saved Projects', icon: Bookmark },
  { to: '/dashboard/subscription', label: 'My Subscription', icon: CreditCard },
  { to: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { to: '/dashboard/resources', label: 'Tender Resources', icon: BookOpen },
  { to: '/dashboard/newsletter', label: 'Newsletter Preferences', icon: Mail },
  { to: '/dashboard/profile', label: 'My Profile', icon: User },
];

export default function DashboardLayout() {
  const { user, isAdmin, logout, notifications } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const outlet = useOutlet();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-6">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-full text-[#292526]/70 hover:bg-[#F8E9E9]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="space-y-1.5">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#B64F76] text-white shadow-xs'
                      : 'text-[#292526]/80 hover:bg-[#F8E9E9] hover:text-[#B64F76]'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.label === 'Notifications' && unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F8E9E9] text-[#B64F76]">
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {isAdmin && (
          <div className="pt-4 border-t border-[#EADBDD]">
            <Link
              to="/admin"
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-semibold bg-[#4A1829] text-white hover:opacity-95 transition-opacity"
            >
              <ShieldCheck className="w-4 h-4 text-[#F8E9E9]" />
              Open Admin Panel
            </Link>
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-[#EADBDD] space-y-3">
        <div className="px-2">
          <p className="text-xs font-semibold text-[#292526] truncate">{user?.full_name}</p>
          <p className="text-[11px] text-[#292526]/60 truncate">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-medium text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 bg-white border-r border-[#EADBDD] sticky top-0 h-screen overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-xl z-10 overflow-y-auto">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-[#EADBDD] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-full border border-[#EADBDD] text-[#292526]"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-[#292526]/70">
              Member Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xs font-semibold text-[#B64F76] hover:underline"
            >
              ← Public Site
            </Link>
            <span className="px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold capitalize">
              {user?.plan?.replace('_', ' ') || 'Basic'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>{outlet}</PageTransition>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
