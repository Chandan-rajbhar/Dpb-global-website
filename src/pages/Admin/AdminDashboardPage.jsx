import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Edit3,
  Eye,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  Quote,
  Search,
  ShieldCheck,
  Tag,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import { GoSidebarExpand } from 'react-icons/go';
import { MdDarkMode, MdLightMode } from 'react-icons/md';
import BrandLogo from '../../components/common/BrandLogo';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { CARIBBEAN_LOCATIONS } from '../../data/seedData';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const TABS = [
  { id: 'overview', label: 'Overview', icon: ShieldCheck },
  { id: 'projects', label: 'Projects & Deadlines', icon: Briefcase },
  { id: 'categories', label: 'Categories', icon: Tag },
  { id: 'articles', label: 'Articles & News', icon: BookOpen },
  { id: 'subscribers', label: 'Newsletter', icon: Mail },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
  { id: 'testimonials', label: 'Testimonials', icon: Quote },
  { id: 'users', label: 'Users & Plans', icon: Users },
  { id: 'profile', label: 'My Profile', icon: User },
];

const EMPTY_PROJECT_FORM = {
  reference_number: '',
  title: '',
  organization: '',
  location: 'Barbados',
  category: 'Consulting / Advisory',
  deadline: '',
  status: 'open',
  is_remote: false,
  is_premium_only: true,
  short_description: '',
  full_description: '',
  submission_instructions: '',
  source_url: '',
};

export default function AdminDashboardPage() {
  const { user, logout, updateProfile } = useAuth();
  const {
    projects,
    categories,
    articles,
    testimonials,
    newsletterSubscribers,
    contactInquiries,
    saveProject,
    deleteProject,
    addCategory,
    removeCategory,
    saveArticle,
    deleteArticle,
    saveTestimonial,
    deleteTestimonial,
    updateInquiryStatus,
  } = useData();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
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

  // Right-Side Drawer State: { type: string, data?: any } | null
  const [drawer, setDrawer] = useState(null);

  // Search / Filter States
  const [projectSearch, setProjectSearch] = useState('');
  const [projectStatusFilter, setProjectStatusFilter] = useState('all');
  const [articleSearch, setArticleSearch] = useState('');
  const [subscriberSearch, setSubscriberSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');

  // Project Form State
  const [editingProject, setEditingProject] = useState(null);
  const [projForm, setProjForm] = useState(EMPTY_PROJECT_FORM);

  // Category Form State
  const [newCategory, setNewCategory] = useState('');

  // Article Form State
  const [artForm, setArtForm] = useState({
    title: '',
    category: 'Articles',
    excerpt: '',
    content: '',
    read_time: '4 min read',
    is_featured: false,
  });

  // Testimonial Form State
  const [testForm, setTestForm] = useState({
    author_name: '',
    designation: '',
    quote: '',
  });

  // Profile Form State
  const [profileName, setProfileName] = useState(user?.full_name || 'Project Calls Admin');
  const [profileCompany, setProfileCompany] = useState(
    user?.company_name || 'Dunn, Pierre Barnett & Company'
  );
  const [profileSaved, setProfileSaved] = useState(false);

  const localUsers = (() => {
    try {
      const raw = localStorage.getItem('pc_local_users_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  })();

  const initials = (user?.full_name || 'PA')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const activeTabLabel = TABS.find((t) => t.id === activeTab)?.label || 'Overview';

  function closeDrawer() {
    setDrawer(null);
    setEditingProject(null);
  }

  function openNewProjectDrawer() {
    setEditingProject(null);
    setProjForm({
      ...EMPTY_PROJECT_FORM,
      category: categories[0] || 'Consulting / Advisory',
    });
    setDrawer({ type: 'project-form' });
  }

  function openEditProjectDrawer(p) {
    setEditingProject(p);
    setProjForm({
      reference_number: p.reference_number || '',
      title: p.title || '',
      organization: p.organization || '',
      location: p.location || 'Barbados',
      category: p.category || 'Consulting / Advisory',
      deadline: p.deadline || '',
      status: p.status || 'open',
      is_remote: Boolean(p.is_remote),
      is_premium_only: Boolean(p.is_premium_only),
      short_description: p.short_description || '',
      full_description: p.full_description || '',
      submission_instructions: p.submission_instructions || '',
      source_url: p.source_url || '',
    });
    setDrawer({ type: 'project-form' });
  }

  async function handleProjectSubmit(e) {
    e.preventDefault();
    await saveProject({
      ...projForm,
      id: editingProject?.id,
      scope_of_work: editingProject?.scope_of_work || ['Deliverables as outlined in official ToR.'],
      eligibility_requirements: editingProject?.eligibility_requirements || [
        'Registered consultant or firm in eligible member territory.',
      ],
    });
    closeDrawer();
  }

  function handleCategorySubmit(e) {
    e.preventDefault();
    if (!newCategory.trim()) return;
    addCategory(newCategory);
    setNewCategory('');
    closeDrawer();
  }

  async function handleArticleSubmit(e) {
    e.preventDefault();
    await saveArticle(artForm);
    setArtForm({
      title: '',
      category: 'Articles',
      excerpt: '',
      content: '',
      read_time: '4 min read',
      is_featured: false,
    });
    closeDrawer();
  }

  async function handleTestimonialSubmit(e) {
    e.preventDefault();
    await saveTestimonial(testForm);
    setTestForm({ author_name: '', designation: '', quote: '' });
    closeDrawer();
  }

  async function handleProfileSave(e) {
    e.preventDefault();
    await updateProfile({ full_name: profileName, company_name: profileCompany });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  }

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  const filteredProjects = projects.filter((p) => {
    const matchesStatus = projectStatusFilter === 'all' || p.status === projectStatusFilter;
    const matchesSearch = `${p.reference_number} ${p.title} ${p.organization} ${p.location} ${p.category}`
      .toLowerCase()
      .includes(projectSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filteredArticles = articles.filter((a) =>
    `${a.title} ${a.category} ${a.excerpt}`.toLowerCase().includes(articleSearch.toLowerCase())
  );

  const filteredSubscribers = newsletterSubscribers.filter((s) =>
    `${s.email} ${s.status}`.toLowerCase().includes(subscriberSearch.toLowerCase())
  );

  const filteredUsers = localUsers.filter((u) =>
    `${u.full_name} ${u.email} ${u.role} ${u.plan}`
      .toLowerCase()
      .includes(userSearch.toLowerCase())
  );

  function renderStatusBadge(status) {
    const normalized = (status || 'open').toLowerCase();
    if (normalized === 'open' || normalized === 'active' || normalized === 'resolved') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (normalized === 'closing_soon' || normalized === 'reviewed') {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    if (normalized === 'closed') {
      return 'bg-rose-50 text-rose-700 border-rose-200';
    }
    return 'bg-[#F8E9E9] text-[#B64F76] border-[#EADBDD]';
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
              title="Project Calls Admin"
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
              Admin Control
            </p>
          )}
          <nav className="space-y-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  title={collapsed ? t.label : undefined}
                  onClick={() => {
                    setActiveTab(t.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full group flex items-center ${
                    collapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3.5 py-2'
                  } rounded-xl text-sm font-medium transition-all cursor-pointer text-left ${
                    isActive
                      ? 'btn-rose-gradient shadow-sm font-semibold'
                      : darkMode
                        ? 'text-[#E5D9DD] hover:bg-[#2A1B21] hover:text-[#F4A2BF]'
                        : 'text-[#292526]/80 hover:bg-[#F8E9E9]/70 hover:text-[#B64F76]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                        isActive ? 'text-white' : ''
                      }`}
                    />
                    {!collapsed && <span className="truncate">{t.label}</span>}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div
        className={`pt-3 border-t border-[#EADBDD] space-y-2 ${
          collapsed ? 'w-full flex flex-col items-center' : ''
        }`}
      >
        {collapsed ? (
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            title={`${user?.full_name || 'Admin'} (${user?.email || ''})`}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs cursor-pointer"
          >
            {initials}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left flex items-center gap-3 p-2.5 rounded-2xl border transition-colors cursor-pointer ${
              darkMode
                ? 'bg-[#24191D] border-[#352A2E] hover:border-[#B64F76]'
                : 'bg-[#FFF9F5] border-[#EADBDD] hover:border-[#B64F76]'
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#292526] truncate">
                {user?.full_name || 'Project Calls Admin'}
              </p>
              <p className="text-[11px] text-[#292526]/60 truncate">
                {user?.email || 'admin@projectcalls.com'}
              </p>
            </div>
          </button>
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
          {!collapsed && <span>Logout Admin</span>}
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

      {/* Main Content Column */}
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
              <span className="hidden sm:inline text-[#292526]/55">Admin Control Center</span>
              <span className="hidden sm:inline text-[#292526]/35">/</span>
              <span className="font-semibold text-[#292526]">{activeTabLabel}</span>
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
              className="btn-rose-gradient inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1440px] w-full mx-auto space-y-8">
          {/* OVERVIEW TAB — Shows all details */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="rounded-[2rem] bg-gradient-to-br from-[#F8E9E9] via-[#FFF9F5] to-[#F8E9E9] border border-[#EADBDD] p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B64F76]/12 text-[11px] font-bold uppercase tracking-widest text-[#B64F76]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Admin Control Center
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
                    Platform Overview
                  </h1>
                  <p className="text-sm text-[#292526]/75">
                    Monitor active tenders, articles, newsletter subscribers, inquiries, and member accounts in one place.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openNewProjectDrawer}
                    className="btn-rose-gradient px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    Add Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawer({ type: 'article-form' })}
                    className="px-5 py-2.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    New Article
                  </button>
                </div>
              </div>

              {/* KPI Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  {
                    label: 'Total Projects',
                    value: projects.length,
                    hint: `${projects.filter((p) => p.status === 'open').length} open tenders`,
                    tab: 'projects',
                    icon: Briefcase,
                  },
                  {
                    label: 'Categories',
                    value: categories.length,
                    hint: 'Active tender sectors',
                    tab: 'categories',
                    icon: Tag,
                  },
                  {
                    label: 'Articles',
                    value: articles.length,
                    hint: 'Published insights',
                    tab: 'articles',
                    icon: BookOpen,
                  },
                  {
                    label: 'Newsletter Subs',
                    value: newsletterSubscribers.length,
                    hint: 'Email recipients',
                    tab: 'subscribers',
                    icon: Mail,
                  },
                  {
                    label: 'Contact Inquiries',
                    value: contactInquiries.length,
                    hint: `${localUsers.length} registered users`,
                    tab: 'inquiries',
                    icon: MessageSquare,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <button
                      key={stat.label}
                      type="button"
                      onClick={() => setActiveTab(stat.tab)}
                      className="editorial-card p-5 text-left flex items-start justify-between gap-3 hover:border-[#B64F76]/50 transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <p className="text-[11px] uppercase tracking-wider text-[#292526]/60 font-semibold">
                          {stat.label}
                        </p>
                        <p className="font-serif text-3xl font-semibold text-[#292526]">
                          {stat.value}
                        </p>
                        <p className="text-[11px] text-[#292526]/60">{stat.hint}</p>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Recent Projects Table */}
              <div className="editorial-card overflow-hidden">
                <div className="p-6 border-b border-[#EADBDD] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-[#292526]">
                      Recent Projects &amp; Deadlines
                    </h2>
                    <p className="text-xs text-[#292526]/60">
                      Click any action to view or edit in the right-side panel
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
                  >
                    Manage All Projects →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                      <tr>
                        <th className="py-3.5 px-5">Reference</th>
                        <th className="py-3.5 px-5">Project Title</th>
                        <th className="py-3.5 px-5">Category</th>
                        <th className="py-3.5 px-5">Deadline</th>
                        <th className="py-3.5 px-5">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]">
                      {projects.slice(0, 5).map((p) => (
                        <tr key={p.id} className="hover:bg-[#FFF9F5]/80 transition-colors">
                          <td className="py-3.5 px-5 font-semibold text-xs text-[#B64F76] whitespace-nowrap">
                            {p.reference_number}
                          </td>
                          <td className="py-3.5 px-5">
                            <p className="font-medium text-[#292526] line-clamp-1">{p.title}</p>
                            <p className="text-xs text-[#292526]/60">
                              {p.organization} • {p.location}
                            </p>
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/75 whitespace-nowrap">
                            {p.category}
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/75 whitespace-nowrap">
                            {p.deadline || 'N/A'}
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${renderStatusBadge(
                                p.status
                              )}`}
                            >
                              {p.status?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setDrawer({ type: 'project-view', data: p })}
                                className="p-2 rounded-full border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                title="View Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditProjectDrawer(p)}
                                className="p-2 rounded-full border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                title="Edit Project"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom 2-Column Details: Inquiries + Users/Articles */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Latest Contact Inquiries */}
                <div className="editorial-card overflow-hidden">
                  <div className="p-5 border-b border-[#EADBDD] flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-[#292526]">
                      Latest Contact Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inquiries')}
                      className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>
                  {contactInquiries.length > 0 ? (
                    <div className="divide-y divide-[#EADBDD]">
                      {contactInquiries.slice(0, 4).map((inq) => (
                        <div
                          key={inq.id}
                          className="p-4 flex items-center justify-between gap-3 hover:bg-[#FFF9F5]/80"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#292526] truncate">
                              {inq.subject}
                            </p>
                            <p className="text-xs text-[#292526]/65 truncate">
                              {inq.full_name} ({inq.email})
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setDrawer({ type: 'inquiry-view', data: inq })}
                            className="px-3 py-1.5 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold shrink-0 cursor-pointer"
                          >
                            View
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-sm text-[#292526]/65">
                      No contact inquiries submitted yet.
                    </div>
                  )}
                </div>

                {/* Member Accounts & Subscribers Summary */}
                <div className="editorial-card overflow-hidden">
                  <div className="p-5 border-b border-[#EADBDD] flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold text-[#292526]">
                      Registered Users &amp; Plans
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('users')}
                      className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="divide-y divide-[#EADBDD]">
                    {localUsers.slice(0, 4).map((u) => (
                      <div key={u.id} className="p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#292526] truncate">
                            {u.full_name}
                          </p>
                          <p className="text-xs text-[#292526]/65 truncate">{u.email}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-semibold capitalize">
                            {u.plan?.replace('_', ' ')}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-[11px] font-medium capitalize text-[#292526]/75">
                            {u.role}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PROJECTS & DEADLINES TAB (Table + Right Drawer CRUD) */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="editorial-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                    Projects &amp; Deadlines
                  </h1>
                  <p className="text-sm text-[#292526]/70">
                    Manage all tender listings, deadlines, and visibility in a structured table.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewProjectDrawer}
                  className="btn-rose-gradient px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer self-start lg:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add New Project
                </button>
              </div>

              {/* Search & Status Filter */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {['all', 'open', 'closing_soon', 'closed', 'draft'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setProjectStatusFilter(st)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors cursor-pointer ${
                        projectStatusFilter === st
                          ? 'btn-rose-gradient'
                          : 'bg-white border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76]'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#B64F76] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Search projects..."
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                  />
                </div>
              </div>

              {/* Projects Table */}
              <div className="editorial-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                      <tr>
                        <th className="py-3.5 px-5">Ref #</th>
                        <th className="py-3.5 px-5">Title &amp; Agency</th>
                        <th className="py-3.5 px-5">Category</th>
                        <th className="py-3.5 px-5">Location</th>
                        <th className="py-3.5 px-5">Deadline</th>
                        <th className="py-3.5 px-5">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]">
                      {filteredProjects.map((p) => (
                        <tr key={p.id} className="hover:bg-[#FFF9F5]/80 transition-colors">
                          <td className="py-3.5 px-5 font-semibold text-xs text-[#B64F76] whitespace-nowrap">
                            {p.reference_number}
                          </td>
                          <td className="py-3.5 px-5 max-w-xs">
                            <p className="font-semibold text-[#292526] truncate">{p.title}</p>
                            <p className="text-xs text-[#292526]/60 truncate">{p.organization}</p>
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/75 whitespace-nowrap">
                            {p.category}
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/75 whitespace-nowrap">
                            {p.location}
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/75 whitespace-nowrap">
                            {p.deadline || 'N/A'}
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${renderStatusBadge(
                                p.status
                              )}`}
                            >
                              {p.status?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setDrawer({ type: 'project-view', data: p })}
                                className="p-2 rounded-full border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                title="View Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditProjectDrawer(p)}
                                className="p-2 rounded-full border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                title="Edit Project"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteProject(p.id)}
                                className="p-2 rounded-full text-rose-700 hover:bg-rose-50 cursor-pointer"
                                title="Delete Project"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* CATEGORIES TAB (Table + Right Drawer) */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="editorial-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                    Project Categories
                  </h1>
                  <p className="text-sm text-[#292526]/70">
                    Organize tender listings across Caribbean procurement sectors.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawer({ type: 'category-form' })}
                  className="btn-rose-gradient px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add Category
                </button>
              </div>

              <div className="editorial-card overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                    <tr>
                      <th className="py-3.5 px-5">Category Name</th>
                      <th className="py-3.5 px-5">Projects Count</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADBDD]">
                    {categories.map((cat) => (
                      <tr key={cat} className="hover:bg-[#FFF9F5]/80">
                        <td className="py-3.5 px-5 font-semibold text-[#292526]">{cat}</td>
                        <td className="py-3.5 px-5 text-xs text-[#292526]/70">
                          {projects.filter((p) => p.category === cat).length} projects
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => removeCategory(cat)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ARTICLES & NEWS TAB (Table + Right Drawer) */}
          {activeTab === 'articles' && (
            <div className="space-y-6">
              <div className="editorial-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                    Articles &amp; News
                  </h1>
                  <p className="text-sm text-[#292526]/70">
                    Publish regional procurement insights, tender tips, and editorial updates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawer({ type: 'article-form' })}
                  className="btn-rose-gradient px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  Publish Article
                </button>
              </div>

              <div className="flex justify-end">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#B64F76] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={articleSearch}
                    onChange={(e) => setArticleSearch(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                  />
                </div>
              </div>

              <div className="editorial-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                      <tr>
                        <th className="py-3.5 px-5">Title</th>
                        <th className="py-3.5 px-5">Category</th>
                        <th className="py-3.5 px-5">Read Time</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]">
                      {filteredArticles.map((a) => (
                        <tr key={a.id} className="hover:bg-[#FFF9F5]/80">
                          <td className="py-3.5 px-5">
                            <p className="font-semibold text-[#292526]">{a.title}</p>
                            <p className="text-xs text-[#292526]/60 line-clamp-1">{a.excerpt}</p>
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold">
                              {a.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/70 whitespace-nowrap">
                            {a.read_time || '4 min read'}
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setDrawer({ type: 'article-view', data: a })}
                                className="p-2 rounded-full border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                title="View Article"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteArticle(a.id)}
                                className="p-2 rounded-full text-rose-700 hover:bg-rose-50 cursor-pointer"
                                title="Delete Article"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* NEWSLETTER TAB */}
          {activeTab === 'subscribers' && (
            <div className="space-y-6">
              <div className="editorial-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                    Newsletter Subscribers ({newsletterSubscribers.length})
                  </h1>
                  <p className="text-sm text-[#292526]/70">
                    Active mailing list recipients for Monday &amp; Thursday alerts.
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#B64F76] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={subscriberSearch}
                    onChange={(e) => setSubscriberSearch(e.target.value)}
                    placeholder="Filter by email..."
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                  />
                </div>
              </div>

              <div className="editorial-card overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                    <tr>
                      <th className="py-3.5 px-5">Email</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5">Subscribed Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADBDD]">
                    {filteredSubscribers.map((s) => (
                      <tr key={s.id} className="hover:bg-[#FFF9F5]/80">
                        <td className="py-3.5 px-5 font-medium text-[#292526]">{s.email}</td>
                        <td className="py-3.5 px-5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${renderStatusBadge(
                              s.status
                            )}`}
                          >
                            {s.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-xs text-[#292526]/65">
                          {new Date(s.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* INQUIRIES TAB (Table + Right Drawer View) */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="editorial-card p-6">
                <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                  Contact Inquiries ({contactInquiries.length})
                </h1>
                <p className="text-sm text-[#292526]/70 mt-1">
                  Review incoming messages and update inquiry resolution status.
                </p>
              </div>

              {contactInquiries.length > 0 ? (
                <div className="editorial-card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                        <tr>
                          <th className="py-3.5 px-5">Subject</th>
                          <th className="py-3.5 px-5">Sender</th>
                          <th className="py-3.5 px-5">Status</th>
                          <th className="py-3.5 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EADBDD]">
                        {contactInquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-[#FFF9F5]/80">
                            <td className="py-3.5 px-5 font-semibold text-[#292526]">
                              {inq.subject}
                            </td>
                            <td className="py-3.5 px-5 text-xs text-[#292526]/70">
                              {inq.full_name} ({inq.email})
                            </td>
                            <td className="py-3.5 px-5 w-40">
                              <Select
                                value={inq.status}
                                onValueChange={(val) => updateInquiryStatus(inq.id, val)}
                              >
                                <SelectTrigger className="rounded-full bg-[#F8E9E9] border-[#EADBDD] py-1.5 px-3 text-xs font-semibold text-[#B64F76]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="new">New</SelectItem>
                                  <SelectItem value="reviewed">Reviewed</SelectItem>
                                  <SelectItem value="resolved">Resolved</SelectItem>
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              <button
                                type="button"
                                onClick={() => setDrawer({ type: 'inquiry-view', data: inq })}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="editorial-card p-10 text-center text-sm text-[#292526]/65">
                  No contact inquiries submitted yet.
                </div>
              )}
            </div>
          )}

          {/* TESTIMONIALS TAB (Table + Right Drawer) */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <div className="editorial-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                    Testimonials
                  </h1>
                  <p className="text-sm text-[#292526]/70">
                    Curate member quotes displayed across the public website.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawer({ type: 'testimonial-form' })}
                  className="btn-rose-gradient px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add Testimonial
                </button>
              </div>

              <div className="editorial-card overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                    <tr>
                      <th className="py-3.5 px-5">Author</th>
                      <th className="py-3.5 px-5">Designation</th>
                      <th className="py-3.5 px-5">Quote</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADBDD]">
                    {testimonials.map((t) => (
                      <tr key={t.id} className="hover:bg-[#FFF9F5]/80">
                        <td className="py-3.5 px-5 font-semibold text-[#292526] whitespace-nowrap">
                          {t.author_name}
                        </td>
                        <td className="py-3.5 px-5 text-xs text-[#B64F76] font-medium whitespace-nowrap">
                          {t.designation}
                        </td>
                        <td className="py-3.5 px-5 text-xs text-[#292526]/75 max-w-md">
                          <p className="line-clamp-2 italic">“{t.quote}”</p>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => deleteTestimonial(t.id)}
                            className="p-2 text-rose-700 hover:bg-rose-50 rounded-full cursor-pointer"
                            title="Delete Testimonial"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* USERS & PLANS TAB */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="editorial-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                    Users &amp; Subscriptions
                  </h1>
                  <p className="text-sm text-[#292526]/70">
                    Directory of registered member and admin accounts.
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#B64F76] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search users..."
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                  />
                </div>
              </div>

              <div className="editorial-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8E9E9]/50 text-[11px] uppercase tracking-wider text-[#292526]/65">
                      <tr>
                        <th className="py-3.5 px-5">Name</th>
                        <th className="py-3.5 px-5">Email</th>
                        <th className="py-3.5 px-5">Role</th>
                        <th className="py-3.5 px-5">Plan</th>
                        <th className="py-3.5 px-5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]">
                      {filteredUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-[#FFF9F5]/80">
                          <td className="py-3.5 px-5 font-semibold text-[#292526]">
                            {u.full_name}
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/75">{u.email}</td>
                          <td className="py-3.5 px-5 capitalize text-xs font-medium">{u.role}</td>
                          <td className="py-3.5 px-5">
                            <span className="px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold capitalize">
                              {u.plan?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-3.5 px-5">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${renderStatusBadge(
                                u.subscription_status
                              )}`}
                            >
                              {u.subscription_status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ADMIN PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="editorial-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="font-serif text-3xl font-semibold text-[#292526]">
                    Admin Profile
                  </h1>
                  <p className="text-sm text-[#292526]/70">
                    Manage your administrator identity and organization details.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold self-start sm:self-auto">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Administrator
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <aside className="editorial-card p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white font-serif text-2xl font-semibold flex items-center justify-center shrink-0 shadow-sm">
                      {initials}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="font-serif text-xl font-semibold text-[#292526] truncate">
                        {profileName}
                      </p>
                      <p className="text-xs text-[#292526]/65 truncate">{profileCompany}</p>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-[#EADBDD] text-xs">
                    <div className="p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
                      <span className="text-[#292526]/65">Email</span>
                      <span className="font-medium text-[#292526] truncate max-w-[165px]">
                        {user?.email || 'admin@projectcalls.com'}
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
                      <span className="text-[#292526]/65">Managed Projects</span>
                      <span className="font-semibold text-[#B64F76]">{projects.length}</span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
                      <span className="text-[#292526]/65">Registered Users</span>
                      <span className="font-semibold text-[#292526]">{localUsers.length}</span>
                    </div>
                  </div>
                </aside>

                <form
                  onSubmit={handleProfileSave}
                  className="lg:col-span-2 editorial-card p-6 sm:p-8 space-y-6"
                >
                  <div className="flex items-center gap-2.5 pb-4 border-b border-[#EADBDD]">
                    <div className="w-9 h-9 rounded-xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#292526]">
                        Administrator Details
                      </h2>
                      <p className="text-xs text-[#292526]/60">
                        Update your display name and organization.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#B64F76]" />
                        Organization
                      </label>
                      <input
                        type="text"
                        value={profileCompany}
                        onChange={(e) => setProfileCompany(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user?.email || 'admin@projectcalls.com'}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F8E9E9]/40 border border-[#EADBDD] text-sm text-[#292526]/60 cursor-not-allowed"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#EADBDD]">
                    <div>
                      {profileSaved && (
                        <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 pt-3">
                          <CheckCircle2 className="w-4 h-4" />
                          Admin profile updated!
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="btn-rose-gradient px-7 py-3 rounded-full text-sm font-semibold cursor-pointer mt-3"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* RIGHT-SIDE SLIDE-OVER DRAWER */}
      <AnimatePresence>
        {drawer && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 bg-[#292526]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl border-l border-[#EADBDD] flex flex-col"
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-[#EADBDD] flex items-center justify-between shrink-0 bg-[#FFF9F5]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#B64F76]">
                    Admin Panel
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-[#292526]">
                    {drawer.type === 'project-form' &&
                      (editingProject ? 'Edit Project' : 'Add New Project')}
                    {drawer.type === 'project-view' && 'Project Details'}
                    {drawer.type === 'category-form' && 'Add New Category'}
                    {drawer.type === 'article-form' && 'Publish New Article'}
                    {drawer.type === 'article-view' && 'Article Preview'}
                    {drawer.type === 'testimonial-form' && 'Add Testimonial'}
                    {drawer.type === 'inquiry-view' && 'Contact Inquiry Details'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="p-2 rounded-full border border-[#EADBDD] text-[#292526]/70 hover:text-[#B64F76] hover:border-[#B64F76] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto p-6">
                {drawer.type === 'project-form' && (
                  <form id="drawer-project-form" onSubmit={handleProjectSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        required
                        placeholder="Reference # (e.g. CDB-2026-99)"
                        value={projForm.reference_number}
                        onChange={(e) =>
                          setProjForm({ ...projForm, reference_number: e.target.value })
                        }
                        className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                      />
                      <input
                        required
                        placeholder="Issuing Organization"
                        value={projForm.organization}
                        onChange={(e) =>
                          setProjForm({ ...projForm, organization: e.target.value })
                        }
                        className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                      />
                    </div>
                    <input
                      required
                      placeholder="Project Title"
                      value={projForm.title}
                      onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Select
                        value={projForm.location}
                        onValueChange={(val) => setProjForm({ ...projForm, location: val })}
                      >
                        <SelectTrigger className="rounded-xl py-2.5">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          {CARIBBEAN_LOCATIONS.map((loc) => (
                            <SelectItem key={loc} value={loc}>
                              {loc}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={projForm.category}
                        onValueChange={(val) => setProjForm({ ...projForm, category: val })}
                      >
                        <SelectTrigger className="rounded-xl py-2.5">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="date"
                        value={projForm.deadline}
                        onChange={(e) => setProjForm({ ...projForm, deadline: e.target.value })}
                        className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                      />
                      <Select
                        value={projForm.status}
                        onValueChange={(val) => setProjForm({ ...projForm, status: val })}
                      >
                        <SelectTrigger className="rounded-xl py-2.5">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="open">Status: Open</SelectItem>
                          <SelectItem value="closing_soon">Status: Closing Soon</SelectItem>
                          <SelectItem value="closed">Status: Closed</SelectItem>
                          <SelectItem value="draft">Status: Draft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <input
                      placeholder="Official Source URL"
                      value={projForm.source_url}
                      onChange={(e) => setProjForm({ ...projForm, source_url: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={2}
                      placeholder="Short description..."
                      value={projForm.short_description}
                      onChange={(e) =>
                        setProjForm({ ...projForm, short_description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={4}
                      placeholder="Full detailed description..."
                      value={projForm.full_description}
                      onChange={(e) =>
                        setProjForm({ ...projForm, full_description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <div className="flex flex-wrap items-center gap-6 text-xs pt-1">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={projForm.is_remote}
                          onChange={(e) =>
                            setProjForm({ ...projForm, is_remote: e.target.checked })
                          }
                          className="accent-[#B64F76]"
                        />
                        Remote Eligible
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={projForm.is_premium_only}
                          onChange={(e) =>
                            setProjForm({ ...projForm, is_premium_only: e.target.checked })
                          }
                          className="accent-[#B64F76]"
                        />
                        Premium-Only Full Details
                      </label>
                    </div>
                  </form>
                )}

                {drawer.type === 'project-view' && drawer.data && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold">
                        {drawer.data.reference_number}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs font-semibold">
                        {drawer.data.category}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border capitalize ${renderStatusBadge(
                          drawer.data.status
                        )}`}
                      >
                        {drawer.data.status?.replace('_', ' ')}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                      {drawer.data.title}
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD]">
                        <p className="text-[#292526]/55">Organization</p>
                        <p className="font-semibold text-[#292526] mt-0.5">
                          {drawer.data.organization}
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD]">
                        <p className="text-[#292526]/55">Location &amp; Deadline</p>
                        <p className="font-semibold text-[#292526] mt-0.5">
                          {drawer.data.location} • {drawer.data.deadline || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#292526]/55">
                        Summary
                      </p>
                      <p className="text-sm text-[#292526]/80 leading-relaxed">
                        {drawer.data.short_description}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#292526]/55">
                        Full Description
                      </p>
                      <p className="text-sm text-[#292526]/80 leading-relaxed">
                        {drawer.data.full_description}
                      </p>
                    </div>
                  </div>
                )}

                {drawer.type === 'category-form' && (
                  <form id="drawer-category-form" onSubmit={handleCategorySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                        Category Name
                      </label>
                      <input
                        required
                        type="text"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="e.g. Climate Finance"
                        className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                      />
                    </div>
                  </form>
                )}

                {drawer.type === 'article-form' && (
                  <form id="drawer-article-form" onSubmit={handleArticleSubmit} className="space-y-4">
                    <input
                      required
                      placeholder="Article Title"
                      value={artForm.title}
                      onChange={(e) => setArtForm({ ...artForm, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <Select
                      value={artForm.category}
                      onValueChange={(val) => setArtForm({ ...artForm, category: val })}
                    >
                      <SelectTrigger className="rounded-xl py-2.5">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Articles">Articles</SelectItem>
                        <SelectItem value="News & Developments">News &amp; Developments</SelectItem>
                        <SelectItem value="Tender Tips">Tender Tips</SelectItem>
                      </SelectContent>
                    </Select>
                    <input
                      required
                      placeholder="Short excerpt..."
                      value={artForm.excerpt}
                      onChange={(e) => setArtForm({ ...artForm, excerpt: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={6}
                      placeholder="Full article content..."
                      value={artForm.content}
                      onChange={(e) => setArtForm({ ...artForm, content: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                  </form>
                )}

                {drawer.type === 'article-view' && drawer.data && (
                  <div className="space-y-4">
                    <span className="px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold">
                      {drawer.data.category}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                      {drawer.data.title}
                    </h3>
                    <p className="text-sm font-medium text-[#292526]/75">{drawer.data.excerpt}</p>
                    <p className="text-sm text-[#292526]/80 leading-relaxed whitespace-pre-line">
                      {drawer.data.content}
                    </p>
                  </div>
                )}

                {drawer.type === 'testimonial-form' && (
                  <form id="drawer-testimonial-form" onSubmit={handleTestimonialSubmit} className="space-y-4">
                    <input
                      required
                      placeholder="Author Name"
                      value={testForm.author_name}
                      onChange={(e) => setTestForm({ ...testForm, author_name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <input
                      required
                      placeholder="Designation / Company"
                      value={testForm.designation}
                      onChange={(e) => setTestForm({ ...testForm, designation: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={4}
                      placeholder="Testimonial quote..."
                      value={testForm.quote}
                      onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                  </form>
                )}

                {drawer.type === 'inquiry-view' && drawer.data && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                      {drawer.data.subject}
                    </h3>
                    <div className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-xs space-y-1">
                      <p>
                        <strong>From:</strong> {drawer.data.full_name}
                      </p>
                      <p>
                        <strong>Email:</strong> {drawer.data.email}
                      </p>
                    </div>
                    <p className="text-sm text-[#292526]/80 leading-relaxed whitespace-pre-line">
                      {drawer.data.message}
                    </p>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="px-6 py-4 border-t border-[#EADBDD] bg-[#FFF9F5] flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="px-5 py-2.5 rounded-full border border-[#EADBDD] bg-white text-xs font-semibold text-[#292526] hover:border-[#B64F76] cursor-pointer"
                >
                  Close
                </button>
                {drawer.type === 'project-form' && (
                  <button
                    type="submit"
                    form="drawer-project-form"
                    className="btn-rose-gradient px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    {editingProject ? 'Update Project' : 'Publish Project'}
                  </button>
                )}
                {drawer.type === 'project-view' && drawer.data && (
                  <button
                    type="button"
                    onClick={() => openEditProjectDrawer(drawer.data)}
                    className="btn-rose-gradient px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Edit Project
                  </button>
                )}
                {drawer.type === 'category-form' && (
                  <button
                    type="submit"
                    form="drawer-category-form"
                    className="btn-rose-gradient px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Add Category
                  </button>
                )}
                {drawer.type === 'article-form' && (
                  <button
                    type="submit"
                    form="drawer-article-form"
                    className="btn-rose-gradient px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Publish Article
                  </button>
                )}
                {drawer.type === 'testimonial-form' && (
                  <button
                    type="submit"
                    form="drawer-testimonial-form"
                    className="btn-rose-gradient px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Add Testimonial
                  </button>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
