import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShieldCheck, User, X } from 'lucide-react';
import { MdDarkMode, MdLightMode } from 'react-icons/md';
import BrandLogo from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/why-project-calls', label: 'Why Project Calls?' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/projects', label: 'Projects' },
  { to: '/articles', label: 'Articles' },
  { to: '/faq', label: 'FAQs' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('pc_theme_v1') === 'dark';
    } catch {
      return false;
    }
  });
  const { user, isAdmin, openAuthModal } = useAuth();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('pc_theme_v1', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF9F5]/95 backdrop-blur-md border-b border-[#EADBDD] shadow-sm'
          : 'bg-[#FFF9F5]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <BrandLogo />

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#B64F76]'
                      : 'text-[#292526]/80 hover:text-[#B64F76]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#B64F76]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-[#2A1B21] border-[#4A363D] text-amber-300 hover:border-[#E87CA3]'
                  : 'bg-white border-[#EADBDD] text-[#B64F76] hover:border-[#B64F76] hover:bg-[#F8E9E9]/50'
              }`}
            >
              <motion.span
                key={darkMode ? 'dark' : 'light'}
                initial={{ rotate: -45, scale: 0.8, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center"
              >
                {darkMode ? <MdDarkMode className="w-5 h-5" /> : <MdLightMode className="w-5 h-5" />}
              </motion.span>
            </motion.button>

            {user ? (
              <>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border border-[#EADBDD] bg-white text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#B64F76]" />
                    Admin
                  </Link>
                )}
                <Link
                  to="/dashboard"
                  title="Open My Dashboard"
                  aria-label="Open My Dashboard"
                  className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#F8E9E9]/80 border border-[#EADBDD] hover:border-[#B64F76] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <User className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold text-[#292526] group-hover:text-[#B64F76] transition-colors">
                    {user.full_name?.split(' ')[0] || 'Dashboard'}
                  </span>
                </Link>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="px-4 py-2 rounded-full text-sm font-semibold text-[#292526] hover:text-[#B64F76] transition-colors cursor-pointer"
                >
                  Login
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openAuthModal('signup')}
                  className="btn-rose-gradient px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                >
                  Get Started
                </motion.button>
              </>
            )}
          </div>

          {/* Mobile Actions & Hamburger */}
          <div className="xl:hidden flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-[#2A1B21] border-[#4A363D] text-amber-300'
                  : 'bg-white border-[#EADBDD] text-[#B64F76]'
              }`}
            >
              {darkMode ? <MdDarkMode className="w-5 h-5" /> : <MdLightMode className="w-5 h-5" />}
            </motion.button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center p-2.5 rounded-full border border-[#EADBDD] bg-white text-[#292526] hover:text-[#B64F76] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="xl:hidden overflow-hidden bg-[#FFF9F5] border-b border-[#EADBDD]"
          >
            <div className="px-4 py-5 space-y-1.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F8E9E9] text-[#B64F76]'
                        : 'text-[#292526] hover:bg-[#F8E9E9]/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-4 mt-3 border-t border-[#EADBDD] flex flex-col gap-2.5">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      className="btn-rose-gradient w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold"
                    >
                      <User className="w-4 h-4" />
                      My Dashboard
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="w-full text-center py-2.5 rounded-full text-sm font-semibold border border-[#EADBDD] bg-white text-[#292526]"
                      >
                        Admin Panel
                      </Link>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        openAuthModal('login');
                      }}
                      className="w-full text-center py-2.5 rounded-full text-sm font-semibold border border-[#EADBDD] bg-white text-[#292526] cursor-pointer"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        openAuthModal('signup');
                      }}
                      className="btn-rose-gradient w-full text-center py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                    >
                      Get Started for Free
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
