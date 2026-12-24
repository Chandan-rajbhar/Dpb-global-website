import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bell,
  Bookmark,
  BookOpen,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Mail,
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { GoSidebarExpand } from 'react-icons/go';
import { MdDarkMode, MdLightMode } from 'react-icons/md';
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('pc_theme_v1') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('pc_theme_v1', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const activeNav = SIDEBAR_LINKS.find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );
  const pageTitle = activeNav?.label || 'Member Dashboard';

  const initials = (user?.full_name || 'M')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  const SidebarContent = ({ collapsed = false }) => (
    <div
      className={`flex flex-col h-full justify-between overflow-hidden ${
        collapsed ? 'p-3 items-center' : 'p-5'
      }`}
    >
      <div className={`space-y-5 ${collapsed ? 'w-full flex flex-col items-center' : ''}`}>
        <div
          className={`flex items-center ${
            collapsed ? 'justify-center' : 'justify-between px-1'
          }`}
        >
          {collapsed ? (
            <Link
              to="/"
              title="Project Calls"
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white font-serif font-bold text-sm flex items-center justify-center shadow-xs"
            >
              PC
            </Link>
          ) : (
            <BrandLogo size="sm" light={darkMode} />
          )}
          {!collapsed && (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-full text-[#292526]/70 hover:bg-[#F8E9E9] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className={`space-y-1.5 ${collapsed ? 'w-full' : ''}`}>
          {!collapsed && (
            <p className="px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#292526]/50">
              Member Portal
            </p>
          )}
          <nav className="space-y-1">
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  title={collapsed ? item.label : undefined}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `relative group flex items-center ${
                      collapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3.5 py-2'
                    } rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'btn-rose-gradient shadow-sm font-semibold'
                        : darkMode
                          ? 'text-[#E5D9DD] hover:bg-[#2A1B21] hover:text-[#F4A2BF]'
                          : 'text-[#292526]/80 hover:bg-[#F8E9E9]/70 hover:text-[#B64F76]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                            isActive ? 'text-white' : ''
                          }`}
                        />
                        {!collapsed && <span>{item.label}</span>}
                      </span>
                      {item.label === 'Notifications' && unreadCount > 0 && (
                        collapsed ? (
                          <span className="absolute top-1.5 right-2.5 w-2 h-2 rounded-full bg-[#B64F76]" />
                        ) : (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-[#B64F76]/15 text-[#B64F76]'
                            }`}
                          >
                            {unreadCount}
                          </span>
                        )
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {isAdmin && (
          <div className={`pt-3 border-t border-[#EADBDD] ${collapsed ? 'w-full' : ''}`}>
            <Link
              to="/admin"
              title={collapsed ? 'Open Admin Panel' : undefined}
              className={`flex items-center ${
                collapsed ? 'justify-center px-0 py-2.5' : 'gap-2.5 px-3.5 py-2'
              } rounded-xl text-sm font-semibold bg-[#4A1829] text-white hover:opacity-95 transition-opacity`}
            >
              <ShieldCheck className="w-4 h-4 text-[#F8E9E9] shrink-0" />
              {!collapsed && <span>Open Admin Panel</span>}
            </Link>
          </div>
        )}
      </div>

      <div className={`pt-3 border-t border-[#EADBDD] space-y-2 ${collapsed ? 'w-full flex flex-col items-center' : ''}`}>
        {collapsed ? (
          <div
            title={`${user?.full_name || ''} (${user?.email || ''})`}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs"
          >
            {initials}
          </div>
        ) : (
          <div
            className={`flex items-center gap-3 p-2.5 rounded-2xl border ${
              darkMode
                ? 'bg-[#24191D] border-[#352A2E]'
                : 'bg-[#FFF9F5] border-[#EADBDD]'
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#292526] truncate">{user?.full_name}</p>
              <p className="text-[11px] text-[#292526]/60 truncate">{user?.email}</p>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          title={collapsed ? 'Sign Out' : undefined}
          className={`w-full flex items-center justify-center gap-2 ${
            collapsed ? 'px-0 py-2.5' : 'px-4 py-2'
          } rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            darkMode
              ? 'text-rose-300 hover:bg-rose-950/50 border border-rose-900/40'
              : 'text-rose-700 hover:bg-rose-50 border border-rose-100'
          }`}
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-screen overflow-hidden bg-[#FFF9F5] flex">
      {/* Desktop Sidebar */}
      <aside
        className={`dashboard-sidebar hidden lg:block shrink-0 bg-white border-r border-[#EADBDD] h-screen overflow-hidden transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-72'
        }`}
      >
        <SidebarContent collapsed={sidebarCollapsed} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="dashboard-sidebar relative w-72 max-w-[85vw] bg-white h-full shadow-xl z-10 overflow-hidden">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="dashboard-header h-20 shrink-0 bg-white/85 backdrop-blur-md border-b border-[#EADBDD] pl-3 sm:pl-4 pr-4 sm:pr-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth >= 1024) {
                  setSidebarCollapsed((prev) => !prev);
                } else {
                  setSidebarOpen(true);
                }
              }}
              className={`p-1 flex items-center justify-center transition-colors cursor-pointer ${
                darkMode
                  ? 'text-[#FAF4F4] hover:text-[#E87CA3]'
                  : 'text-[#292526] hover:text-[#B64F76]'
              }`}
              aria-label="Toggle sidebar"
              title="Toggle sidebar"
            >
              <GoSidebarExpand className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="hidden sm:inline text-[#292526]/55">Member Dashboard</span>
              <span className="hidden sm:inline text-[#292526]/35">/</span>
              <span className="font-semibold text-[#292526]">{pageTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-[#2A1B21] border-[#4A363D] text-amber-300 hover:border-[#E87CA3]'
                  : 'bg-[#FFF9F5] border-[#EADBDD] text-[#B64F76] hover:border-[#B64F76] hover:bg-[#F8E9E9]/50'
              }`}
            >
              {darkMode ? <MdDarkMode className="w-4 h-4" /> : <MdLightMode className="w-4 h-4" />}
            </motion.button>

            <Link
              to="/"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                darkMode
                  ? 'border-[#352A2E] text-[#E87CA3] hover:bg-[#2A1B21]'
                  : 'border-[#EADBDD] text-[#B64F76] hover:bg-[#F8E9E9]/60'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>

            <span className="px-3 py-1 rounded-full bg-[#B64F76]/15 text-[#B64F76] text-xs font-semibold capitalize">
              {user?.plan?.replace('_', ' ') || 'Basic'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1440px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>{outlet}</PageTransition>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
