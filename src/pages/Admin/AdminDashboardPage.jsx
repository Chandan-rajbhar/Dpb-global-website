import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  Filter,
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

const SIDEBAR_GROUPS = [
  {
    title: 'OVERVIEW',
    items: [{ id: 'overview', label: 'Overview', icon: ShieldCheck }],
  },
  {
    title: 'TENDERS & CONTENT',
    items: [
      { id: 'projects', label: 'Projects & Deadlines', icon: Briefcase },
      { id: 'categories', label: 'Categories', icon: Tag },
      { id: 'articles', label: 'Articles & News', icon: BookOpen },
    ],
  },
  {
    title: 'COMMUNITY',
    items: [
      { id: 'users', label: 'Users & Plans', icon: Users },
      { id: 'subscribers', label: 'Newsletter', icon: Mail },
      { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
      { id: 'testimonials', label: 'Testimonials', icon: Quote },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [{ id: 'profile', label: 'My Profile', icon: User }],
  },
];

const ALL_TABS = SIDEBAR_GROUPS.flatMap((g) => g.items);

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

const PAGE_SIZE = 8;

function getInitials(text) {
  return (text || 'PC')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

function TablePagination({ total, page, pageSize = PAGE_SIZE, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);

  return (
    <div className="px-5 py-3.5 border-t border-[#EADBDD] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#292526]/65 bg-white">
      <span>
        Showing <strong className="text-[#292526]">{start}</strong> to{' '}
        <strong className="text-[#292526]">{end}</strong> of{' '}
        <strong className="text-[#292526]">{total}</strong> results
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="px-3 py-1.5 rounded-lg border border-[#EADBDD] bg-white text-xs font-medium text-[#292526] disabled:opacity-40 hover:border-[#B64F76] cursor-pointer disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <span className="px-2 font-medium text-[#292526]">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="px-3 py-1.5 rounded-lg border border-[#EADBDD] bg-white text-xs font-medium text-[#292526] disabled:opacity-40 hover:border-[#B64F76] cursor-pointer disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}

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

  // Right-Side Drawer State
  const [drawer, setDrawer] = useState(null);

  // Search, Filter & Pagination States
  const [projectSearch, setProjectSearch] = useState('');
  const [projectStatusFilter, setProjectStatusFilter] = useState('all');
  const [showProjectFilterBar, setShowProjectFilterBar] = useState(false);
  const [projectPage, setProjectPage] = useState(1);

  const [articleSearch, setArticleSearch] = useState('');
  const [articlePage, setArticlePage] = useState(1);

  const [subscriberSearch, setSubscriberSearch] = useState('');
  const [subscriberPage, setSubscriberPage] = useState(1);

  const [userSearch, setUserSearch] = useState('');
  const [userPage, setUserPage] = useState(1);

  // Form States
  const [editingProject, setEditingProject] = useState(null);
  const [projForm, setProjForm] = useState(EMPTY_PROJECT_FORM);
  const [newCategory, setNewCategory] = useState('');
  const [artForm, setArtForm] = useState({
    title: '',
    category: 'Articles',
    excerpt: '',
    content: '',
    read_time: '4 min read',
    is_featured: false,
  });
  const [testForm, setTestForm] = useState({
    author_name: '',
    designation: '',
    quote: '',
  });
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

  const initials = getInitials(user?.full_name || 'Project Calls Admin');
  const activeTabLabel = ALL_TABS.find((t) => t.id === activeTab)?.label || 'Overview';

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

  function exportCsv(filename, headers, rows) {
    const csvLines = [
      headers.join(','),
      ...rows.map((r) =>
        r.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(',')
      ),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredProjects = projects.filter((p) => {
    const matchesStatus = projectStatusFilter === 'all' || p.status === projectStatusFilter;
    const matchesSearch = `${p.reference_number} ${p.title} ${p.organization} ${p.location} ${p.category}`
      .toLowerCase()
      .includes(projectSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });
  const pagedProjects = filteredProjects.slice(
    (projectPage - 1) * PAGE_SIZE,
    projectPage * PAGE_SIZE
  );

  const filteredArticles = articles.filter((a) =>
    `${a.title} ${a.category} ${a.excerpt}`.toLowerCase().includes(articleSearch.toLowerCase())
  );
  const pagedArticles = filteredArticles.slice(
    (articlePage - 1) * PAGE_SIZE,
    articlePage * PAGE_SIZE
  );

  const filteredSubscribers = newsletterSubscribers.filter((s) =>
    `${s.email} ${s.status}`.toLowerCase().includes(subscriberSearch.toLowerCase())
  );
  const pagedSubscribers = filteredSubscribers.slice(
    (subscriberPage - 1) * PAGE_SIZE,
    subscriberPage * PAGE_SIZE
  );

  const filteredUsers = localUsers.filter((u) =>
    `${u.full_name} ${u.email} ${u.role} ${u.plan}`
      .toLowerCase()
      .includes(userSearch.toLowerCase())
  );
  const pagedUsers = filteredUsers.slice((userPage - 1) * PAGE_SIZE, userPage * PAGE_SIZE);

  function renderStatusBadge(status) {
    const normalized = (status || 'open').toLowerCase();
    if (normalized === 'open' || normalized === 'active' || normalized === 'resolved') {
      return {
        pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500',
      };
    }
    if (normalized === 'closing_soon' || normalized === 'reviewed') {
      return {
        pill: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500',
      };
    }
    if (normalized === 'closed') {
      return {
        pill: 'bg-rose-50 text-rose-700 border-rose-200',
        dot: 'bg-rose-500',
      };
    }
    return {
      pill: 'bg-[#F8E9E9] text-[#B64F76] border-[#EADBDD]',
      dot: 'bg-[#B64F76]',
    };
  }

  const SidebarContent = ({ collapsed = false }) => (
    <div
      className={`flex flex-col h-full justify-between overflow-hidden ${
        collapsed ? 'p-3 items-center' : 'p-4'
      }`}
    >
      <div className={`space-y-5 overflow-hidden ${collapsed ? 'w-full flex flex-col items-center' : ''}`}>
        <div
          className={`flex items-center ${
            collapsed ? 'justify-center' : 'justify-between px-2 pt-1'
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

        <div className={`space-y-4 ${collapsed ? 'w-full' : ''}`}>
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1">
              {!collapsed && (
                <p className="px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#292526]/45">
                  {group.title}
                </p>
              )}
              <nav className="space-y-0.5">
                {group.items.map((t) => {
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
                        collapsed ? 'justify-center px-0 py-2' : 'gap-2.5 px-3 py-2'
                      } rounded-lg text-[13px] font-medium transition-colors cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#F8E9E9] text-[#B64F76] font-semibold'
                          : darkMode
                            ? 'text-[#E5D9DD] hover:bg-[#2A1B21] hover:text-[#F4A2BF]'
                            : 'text-[#292526]/75 hover:bg-[#FFF9F5] hover:text-[#B64F76]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {!collapsed && <span className="truncate">{t.label}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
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
            className="w-9 h-9 rounded-full bg-[#B64F76] text-white text-xs font-bold flex items-center justify-center shrink-0 cursor-pointer"
          >
            {initials}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left flex items-center gap-2.5 p-2 rounded-xl border transition-colors cursor-pointer ${
              darkMode
                ? 'bg-[#24191D] border-[#352A2E] hover:border-[#B64F76]'
                : 'bg-[#FFF9F5] border-[#EADBDD] hover:border-[#B64F76]'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-[#B64F76] text-white text-xs font-bold flex items-center justify-center shrink-0">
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
          title={collapsed ? 'Logout Admin' : undefined}
          className={`w-full flex items-center justify-center gap-2 ${
            collapsed ? 'px-0 py-2' : 'px-3 py-2'
          } rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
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
          sidebarCollapsed ? 'w-20' : 'w-64'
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
          <aside className="dashboard-sidebar relative w-64 max-w-[85vw] bg-white h-full shadow-xl z-10 overflow-hidden">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="dashboard-header h-20 shrink-0 bg-white/90 backdrop-blur-md border-b border-[#EADBDD] pl-3 sm:pl-4 pr-4 sm:pr-8 flex items-center justify-between sticky top-0 z-30">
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
            <span className="text-xs font-bold uppercase tracking-wider text-[#292526]/70">
              {activeTabLabel}
            </span>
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
                  : 'bg-[#FFF9F5] border-[#EADBDD] text-[#B64F76] hover:border-[#B64F76]'
              }`}
            >
              {darkMode ? <MdDarkMode className="w-4 h-4" /> : <MdLightMode className="w-4 h-4" />}
            </motion.button>

            <Link
              to="/"
              className="btn-rose-gradient inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-5 w-full space-y-6">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Clean Page Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      Overview
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Monitor all tenders, members, inquiries, and platform activity.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      exportCsv(
                        'projects-summary.csv',
                        ['Reference', 'Title', 'Organization', 'Category', 'Location', 'Deadline', 'Status'],
                        projects.map((p) => [
                          p.reference_number,
                          p.title,
                          p.organization,
                          p.category,
                          p.location,
                          p.deadline,
                          p.status,
                        ])
                      )
                    }
                    className="px-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export
                  </button>
                  <button
                    type="button"
                    onClick={openNewProjectDrawer}
                    className="btn-rose-gradient px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Project
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  {
                    label: 'Total Projects',
                    value: projects.length,
                    hint: `${projects.filter((p) => p.status === 'open').length} active open`,
                    tab: 'projects',
                    icon: Briefcase,
                  },
                  {
                    label: 'Registered Users',
                    value: localUsers.length,
                    hint: 'Member & admin accounts',
                    tab: 'users',
                    icon: Users,
                  },
                  {
                    label: 'Articles',
                    value: articles.length,
                    hint: 'Published guides',
                    tab: 'articles',
                    icon: BookOpen,
                  },
                  {
                    label: 'Newsletter Subs',
                    value: newsletterSubscribers.length,
                    hint: 'Email subscribers',
                    tab: 'subscribers',
                    icon: Mail,
                  },
                  {
                    label: 'Inquiries',
                    value: contactInquiries.length,
                    hint: `${categories.length} tender categories`,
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
                      className="bg-white border border-[#EADBDD] rounded-xl p-5 text-left flex items-start justify-between gap-3 hover:border-[#B64F76]/50 transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <p className="text-[11px] uppercase tracking-wider text-[#292526]/55 font-semibold">
                          {stat.label}
                        </p>
                        <p className="font-serif text-3xl font-semibold text-[#292526]">
                          {stat.value}
                        </p>
                        <p className="text-[11px] text-[#292526]/60">{stat.hint}</p>
                      </div>
                      <div className="w-9 h-9 rounded-lg bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Recent Projects Table */}
              <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-[#EADBDD] flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-sm text-[#292526]">
                      Recent Projects &amp; Deadlines
                    </h2>
                    <p className="text-xs text-[#292526]/60">
                      Latest tenders published across Caribbean regions
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
                  >
                    View all →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                      <tr>
                        <th className="py-3 px-5">Organization / Project</th>
                        <th className="py-3 px-5">Reference</th>
                        <th className="py-3 px-5">Category</th>
                        <th className="py-3 px-5">Deadline</th>
                        <th className="py-3 px-5">Status</th>
                        <th className="py-3 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]/70">
                      {projects.slice(0, 5).map((p) => {
                        const badge = renderStatusBadge(p.status);
                        return (
                          <tr key={p.id} className="hover:bg-[#FFF9F5] transition-colors">
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-bold flex items-center justify-center shrink-0">
                                  {getInitials(p.organization)}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#292526] text-xs sm:text-sm truncate max-w-xs">
                                    {p.title}
                                  </p>
                                  <p className="text-xs text-[#292526]/60 truncate">
                                    {p.organization} • {p.location}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-5 text-xs font-medium text-[#292526]/75 whitespace-nowrap">
                              {p.reference_number}
                            </td>
                            <td className="py-3.5 px-5 whitespace-nowrap">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-semibold">
                                {p.category}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-xs text-[#292526]/70 whitespace-nowrap">
                              {p.deadline || '—'}
                            </td>
                            <td className="py-3.5 px-5 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${badge.pill}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                                {p.status?.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setDrawer({ type: 'project-view', data: p })}
                                  className="p-1.5 rounded-lg border border-[#EADBDD] text-[#292526]/70 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                  title="View"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openEditProjectDrawer(p)}
                                  className="p-1.5 rounded-lg border border-[#EADBDD] text-[#292526]/70 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                  title="Edit"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom 2-Column Overview Tables: Users & Inquiries */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#EADBDD] flex items-center justify-between">
                    <h2 className="font-semibold text-sm text-[#292526]">
                      Registered Users &amp; Plans
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('users')}
                      className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="divide-y divide-[#EADBDD]/70">
                    {localUsers.slice(0, 5).map((u) => {
                      const badge = renderStatusBadge(u.subscription_status);
                      return (
                        <div key={u.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-bold flex items-center justify-center shrink-0">
                              {getInitials(u.full_name)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-semibold text-[#292526] truncate">
                                {u.full_name}
                              </p>
                              <p className="text-xs text-[#292526]/60 truncate">{u.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-semibold capitalize">
                              {u.plan?.replace('_', ' ')}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${badge.pill}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                              {u.subscription_status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#EADBDD] flex items-center justify-between">
                    <h2 className="font-semibold text-sm text-[#292526]">
                      Latest Contact Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inquiries')}
                      className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
                    >
                      View all →
                    </button>
                  </div>
                  {contactInquiries.length > 0 ? (
                    <div className="divide-y divide-[#EADBDD]/70">
                      {contactInquiries.slice(0, 5).map((inq) => (
                        <div
                          key={inq.id}
                          className="px-5 py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-[#292526] truncate">
                              {inq.subject}
                            </p>
                            <p className="text-xs text-[#292526]/60 truncate">
                              {inq.full_name} • {inq.email}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setDrawer({ type: 'inquiry-view', data: inq })}
                            className="px-3 py-1.5 rounded-lg bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold cursor-pointer shrink-0"
                          >
                            View
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-xs text-[#292526]/60">
                      No contact inquiries submitted yet.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PROJECTS & DEADLINES TAB */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      Projects &amp; Deadlines
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Manage all Caribbean tenders, deadlines, and visibility.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      exportCsv(
                        'projects.csv',
                        ['Reference', 'Title', 'Organization', 'Category', 'Location', 'Deadline', 'Status'],
                        filteredProjects.map((p) => [
                          p.reference_number,
                          p.title,
                          p.organization,
                          p.category,
                          p.location,
                          p.deadline,
                          p.status,
                        ])
                      )
                    }
                    className="px-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export
                  </button>
                  <button
                    type="button"
                    onClick={openNewProjectDrawer}
                    className="btn-rose-gradient px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Project
                  </button>
                </div>
              </div>

              {/* Search & Filter Toolbar */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-[#292526]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={projectSearch}
                      onChange={(e) => {
                        setProjectSearch(e.target.value);
                        setProjectPage(1);
                      }}
                      placeholder="Search projects..."
                      className="w-full pl-10 pr-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowProjectFilterBar((prev) => !prev)}
                    className={`px-3.5 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      showProjectFilterBar || projectStatusFilter !== 'all'
                        ? 'bg-[#F8E9E9] border-[#B64F76]/40 text-[#B64F76]'
                        : 'bg-white border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76]'
                    }`}
                  >
                    <Filter className="w-3.5 h-3.5" />
                    Filter
                  </button>
                </div>

                {showProjectFilterBar && (
                  <div className="flex flex-wrap items-center gap-2">
                    {['all', 'open', 'closing_soon', 'closed', 'draft'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setProjectStatusFilter(st);
                          setProjectPage(1);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                          projectStatusFilter === st
                            ? 'btn-rose-gradient'
                            : 'bg-white border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76]'
                        }`}
                      >
                        {st.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Clean Table */}
              <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                      <tr>
                        <th className="py-3.5 px-5">Project / Organization</th>
                        <th className="py-3.5 px-5">Ref #</th>
                        <th className="py-3.5 px-5">Category</th>
                        <th className="py-3.5 px-5">Deadline</th>
                        <th className="py-3.5 px-5">Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]/70">
                      {pagedProjects.map((p) => {
                        const badge = renderStatusBadge(p.status);
                        return (
                          <tr key={p.id} className="hover:bg-[#FFF9F5] transition-colors">
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-bold flex items-center justify-center shrink-0">
                                  {getInitials(p.organization)}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#292526] truncate max-w-xs">
                                    {p.title}
                                  </p>
                                  <p className="text-xs text-[#292526]/60 truncate">
                                    {p.organization} • {p.location}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-5 text-xs font-medium text-[#292526]/75 whitespace-nowrap">
                              {p.reference_number}
                            </td>
                            <td className="py-3.5 px-5 whitespace-nowrap">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-semibold">
                                {p.category}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-xs text-[#292526]/70 whitespace-nowrap">
                              {p.deadline || '—'}
                            </td>
                            <td className="py-3.5 px-5 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${badge.pill}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                                {p.status?.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setDrawer({ type: 'project-view', data: p })}
                                  className="p-1.5 rounded-lg border border-[#EADBDD] text-[#292526]/70 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                  title="View Details"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openEditProjectDrawer(p)}
                                  className="p-1.5 rounded-lg border border-[#EADBDD] text-[#292526]/70 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                  title="Edit Project"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteProject(p.id)}
                                  className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50 cursor-pointer"
                                  title="Delete Project"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <TablePagination
                  total={filteredProjects.length}
                  page={projectPage}
                  onPageChange={setProjectPage}
                />
              </div>
            </div>
          )}

          {/* CATEGORIES TAB */}
          {activeTab === 'categories' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <Tag className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      Categories
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Organize tender listings across procurement sectors.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawer({ type: 'category-form' })}
                  className="btn-rose-gradient px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Category
                </button>
              </div>

              <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                    <tr>
                      <th className="py-3.5 px-5">Category Name</th>
                      <th className="py-3.5 px-5">Linked Projects</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADBDD]/70">
                    {categories.map((cat) => (
                      <tr key={cat} className="hover:bg-[#FFF9F5]">
                        <td className="py-3.5 px-5 font-semibold text-[#292526]">{cat}</td>
                        <td className="py-3.5 px-5">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold">
                            {projects.filter((p) => p.category === cat).length} Projects
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => removeCategory(cat)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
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

          {/* ARTICLES & NEWS TAB */}
          {activeTab === 'articles' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      Articles &amp; News
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Publish regional procurement insights and tender tips.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawer({ type: 'article-form' })}
                  className="btn-rose-gradient px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Publish Article
                </button>
              </div>

              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#292526]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={articleSearch}
                  onChange={(e) => {
                    setArticleSearch(e.target.value);
                    setArticlePage(1);
                  }}
                  placeholder="Search articles..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                />
              </div>

              <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                      <tr>
                        <th className="py-3.5 px-5">Article Title</th>
                        <th className="py-3.5 px-5">Category</th>
                        <th className="py-3.5 px-5">Read Time</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]/70">
                      {pagedArticles.map((a) => (
                        <tr key={a.id} className="hover:bg-[#FFF9F5]">
                          <td className="py-3.5 px-5">
                            <p className="font-semibold text-[#292526]">{a.title}</p>
                            <p className="text-xs text-[#292526]/60 line-clamp-1">{a.excerpt}</p>
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="px-2.5 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-semibold">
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
                                className="p-1.5 rounded-lg border border-[#EADBDD] text-[#292526]/70 hover:border-[#B64F76] hover:text-[#B64F76] cursor-pointer"
                                title="View Article"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteArticle(a.id)}
                                className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50 cursor-pointer"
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
                <TablePagination
                  total={filteredArticles.length}
                  page={articlePage}
                  onPageChange={setArticlePage}
                />
              </div>
            </div>
          )}

          {/* NEWSLETTER TAB */}
          {activeTab === 'subscribers' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      Newsletter Subscribers
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Manage email subscribers for Monday &amp; Thursday alerts.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    exportCsv(
                      'subscribers.csv',
                      ['Email', 'Status', 'Subscribed Date'],
                      filteredSubscribers.map((s) => [s.email, s.status, s.created_at])
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export
                </button>
              </div>

              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#292526]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={subscriberSearch}
                  onChange={(e) => {
                    setSubscriberSearch(e.target.value);
                    setSubscriberPage(1);
                  }}
                  placeholder="Search subscribers..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                />
              </div>

              <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                    <tr>
                      <th className="py-3.5 px-5">Email</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5">Subscribed Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADBDD]/70">
                    {pagedSubscribers.map((s) => {
                      const badge = renderStatusBadge(s.status);
                      return (
                        <tr key={s.id} className="hover:bg-[#FFF9F5]">
                          <td className="py-3.5 px-5 font-medium text-[#292526]">{s.email}</td>
                          <td className="py-3.5 px-5">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${badge.pill}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                              {s.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#292526]/65">
                            {new Date(s.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <TablePagination
                  total={filteredSubscribers.length}
                  page={subscriberPage}
                  onPageChange={setSubscriberPage}
                />
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                    Contact Inquiries
                  </h1>
                  <p className="text-xs sm:text-sm text-[#292526]/65">
                    Review incoming messages and update resolution status.
                  </p>
                </div>
              </div>

              {contactInquiries.length > 0 ? (
                <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                        <tr>
                          <th className="py-3.5 px-5">Sender</th>
                          <th className="py-3.5 px-5">Subject</th>
                          <th className="py-3.5 px-5">Status</th>
                          <th className="py-3.5 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EADBDD]/70">
                        {contactInquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-[#FFF9F5]">
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-bold flex items-center justify-center shrink-0">
                                  {getInitials(inq.full_name)}
                                </div>
                                <div>
                                  <p className="font-semibold text-[#292526]">{inq.full_name}</p>
                                  <p className="text-xs text-[#292526]/60">{inq.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-5 font-medium text-[#292526]">
                              {inq.subject}
                            </td>
                            <td className="py-3.5 px-5 w-40">
                              <Select
                                value={inq.status}
                                onValueChange={(val) => updateInquiryStatus(inq.id, val)}
                              >
                                <SelectTrigger className="rounded-lg bg-[#FFF9F5] border-[#EADBDD] py-1.5 px-3 text-xs font-semibold text-[#B64F76]">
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
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold cursor-pointer"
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
                <div className="bg-white border border-[#EADBDD] rounded-xl p-10 text-center text-sm text-[#292526]/65">
                  No contact inquiries submitted yet.
                </div>
              )}
            </div>
          )}

          {/* TESTIMONIALS TAB */}
          {activeTab === 'testimonials' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      Testimonials
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Curate member quotes displayed across the public website.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawer({ type: 'testimonial-form' })}
                  className="btn-rose-gradient px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Testimonial
                </button>
              </div>

              <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                    <tr>
                      <th className="py-3.5 px-5">Author</th>
                      <th className="py-3.5 px-5">Designation</th>
                      <th className="py-3.5 px-5">Quote</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADBDD]/70">
                    {testimonials.map((t) => (
                      <tr key={t.id} className="hover:bg-[#FFF9F5]">
                        <td className="py-3.5 px-5 font-semibold text-[#292526] whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-bold flex items-center justify-center shrink-0">
                              {getInitials(t.author_name)}
                            </div>
                            {t.author_name}
                          </div>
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
                            className="p-1.5 text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer"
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
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      Users &amp; Plans
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Manage registered member accounts and subscription tiers.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    exportCsv(
                      'users.csv',
                      ['Name', 'Email', 'Role', 'Plan', 'Status'],
                      filteredUsers.map((u) => [
                        u.full_name,
                        u.email,
                        u.role,
                        u.plan,
                        u.subscription_status,
                      ])
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export
                </button>
              </div>

              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#292526]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => {
                    setUserSearch(e.target.value);
                    setUserPage(1);
                  }}
                  placeholder="Search users..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-white border border-[#EADBDD] text-xs focus:outline-none focus:border-[#B64F76]"
                />
              </div>

              <div className="bg-white border border-[#EADBDD] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FFF9F5] border-b border-[#EADBDD] text-[11px] uppercase tracking-wider text-[#292526]/55">
                      <tr>
                        <th className="py-3.5 px-5">User</th>
                        <th className="py-3.5 px-5">Email</th>
                        <th className="py-3.5 px-5">Role</th>
                        <th className="py-3.5 px-5">Plan</th>
                        <th className="py-3.5 px-5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADBDD]/70">
                      {pagedUsers.map((u) => {
                        const badge = renderStatusBadge(u.subscription_status);
                        return (
                          <tr key={u.id} className="hover:bg-[#FFF9F5]">
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-bold flex items-center justify-center shrink-0">
                                  {getInitials(u.full_name)}
                                </div>
                                <span className="font-semibold text-[#292526]">{u.full_name}</span>
                              </div>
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
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border capitalize ${badge.pill}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                                {u.subscription_status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <TablePagination
                  total={filteredUsers.length}
                  page={userPage}
                  onPageChange={setUserPage}
                />
              </div>
            </div>
          )}

          {/* ADMIN PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8E9E9] border border-[#EADBDD] text-[#B64F76] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                      My Profile
                    </h1>
                    <p className="text-xs sm:text-sm text-[#292526]/65">
                      Manage your administrator identity and organization details.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Administrator
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <aside className="bg-white border border-[#EADBDD] rounded-xl p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#B64F76] text-white font-serif text-xl font-semibold flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-lg font-semibold text-[#292526] truncate">
                        {profileName}
                      </p>
                      <p className="text-xs text-[#292526]/60 truncate">{profileCompany}</p>
                    </div>
                  </div>
                  <div className="space-y-2.5 pt-4 border-t border-[#EADBDD] text-xs">
                    <div className="p-3 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
                      <span className="text-[#292526]/65">Email</span>
                      <span className="font-medium text-[#292526] truncate max-w-[165px]">
                        {user?.email || 'admin@projectcalls.com'}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
                      <span className="text-[#292526]/65">Managed Projects</span>
                      <span className="font-semibold text-[#B64F76]">{projects.length}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
                      <span className="text-[#292526]/65">Registered Users</span>
                      <span className="font-semibold text-[#292526]">{localUsers.length}</span>
                    </div>
                  </div>
                </aside>

                <form
                  onSubmit={handleProfileSave}
                  className="lg:col-span-2 bg-white border border-[#EADBDD] rounded-xl p-6 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/70">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/70 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#B64F76]" />
                        Organization
                      </label>
                      <input
                        type="text"
                        value={profileCompany}
                        onChange={(e) => setProfileCompany(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/70">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user?.email || 'admin@projectcalls.com'}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8E9E9]/40 border border-[#EADBDD] text-sm text-[#292526]/60 cursor-not-allowed"
                    />
                  </div>

                  <div className="pt-3 flex items-center justify-between border-t border-[#EADBDD]">
                    <div>
                      {profileSaved && (
                        <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          Profile updated!
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="btn-rose-gradient px-6 py-2.5 rounded-lg text-xs font-semibold cursor-pointer"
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
              <div className="px-6 py-4 border-b border-[#EADBDD] flex items-center justify-between shrink-0 bg-[#FFF9F5]">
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
                  className="p-2 rounded-lg border border-[#EADBDD] text-[#292526]/70 hover:text-[#B64F76] hover:border-[#B64F76] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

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
                        className="px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                      />
                      <input
                        required
                        placeholder="Issuing Organization"
                        value={projForm.organization}
                        onChange={(e) =>
                          setProjForm({ ...projForm, organization: e.target.value })
                        }
                        className="px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                      />
                    </div>
                    <input
                      required
                      placeholder="Project Title"
                      value={projForm.title}
                      onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Select
                        value={projForm.location}
                        onValueChange={(val) => setProjForm({ ...projForm, location: val })}
                      >
                        <SelectTrigger className="rounded-lg py-2.5">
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
                        <SelectTrigger className="rounded-lg py-2.5">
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
                        className="px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                      />
                      <Select
                        value={projForm.status}
                        onValueChange={(val) => setProjForm({ ...projForm, status: val })}
                      >
                        <SelectTrigger className="rounded-lg py-2.5">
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
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={2}
                      placeholder="Short description..."
                      value={projForm.short_description}
                      onChange={(e) =>
                        setProjForm({ ...projForm, short_description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={4}
                      placeholder="Full detailed description..."
                      value={projForm.full_description}
                      onChange={(e) =>
                        setProjForm({ ...projForm, full_description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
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
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                      {drawer.data.title}
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-[#FFF9F5] border border-[#EADBDD]">
                        <p className="text-[#292526]/55">Organization</p>
                        <p className="font-semibold text-[#292526] mt-0.5">
                          {drawer.data.organization}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#FFF9F5] border border-[#EADBDD]">
                        <p className="text-[#292526]/55">Location &amp; Deadline</p>
                        <p className="font-semibold text-[#292526] mt-0.5">
                          {drawer.data.location} • {drawer.data.deadline || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#292526]/80 leading-relaxed">
                      {drawer.data.short_description}
                    </p>
                    <p className="text-sm text-[#292526]/80 leading-relaxed">
                      {drawer.data.full_description}
                    </p>
                  </div>
                )}

                {drawer.type === 'category-form' && (
                  <form id="drawer-category-form" onSubmit={handleCategorySubmit} className="space-y-4">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                      Category Name
                    </label>
                    <input
                      required
                      type="text"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      placeholder="e.g. Climate Finance"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                    />
                  </form>
                )}

                {drawer.type === 'article-form' && (
                  <form id="drawer-article-form" onSubmit={handleArticleSubmit} className="space-y-4">
                    <input
                      required
                      placeholder="Article Title"
                      value={artForm.title}
                      onChange={(e) => setArtForm({ ...artForm, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <Select
                      value={artForm.category}
                      onValueChange={(val) => setArtForm({ ...artForm, category: val })}
                    >
                      <SelectTrigger className="rounded-lg py-2.5">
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
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={6}
                      placeholder="Full article content..."
                      value={artForm.content}
                      onChange={(e) => setArtForm({ ...artForm, content: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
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
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <input
                      required
                      placeholder="Designation / Company"
                      value={testForm.designation}
                      onChange={(e) => setTestForm({ ...testForm, designation: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                    <textarea
                      required
                      rows={4}
                      placeholder="Testimonial quote..."
                      value={testForm.quote}
                      onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                    />
                  </form>
                )}

                {drawer.type === 'inquiry-view' && drawer.data && (
                  <div className="space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                      {drawer.data.subject}
                    </h3>
                    <div className="p-4 rounded-lg bg-[#FFF9F5] border border-[#EADBDD] text-xs space-y-1">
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

              <div className="px-6 py-4 border-t border-[#EADBDD] bg-[#FFF9F5] flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="px-4 py-2 rounded-lg border border-[#EADBDD] bg-white text-xs font-semibold text-[#292526] hover:border-[#B64F76] cursor-pointer"
                >
                  Close
                </button>
                {drawer.type === 'project-form' && (
                  <button
                    type="submit"
                    form="drawer-project-form"
                    className="btn-rose-gradient px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    {editingProject ? 'Update Project' : 'Publish Project'}
                  </button>
                )}
                {drawer.type === 'project-view' && drawer.data && (
                  <button
                    type="button"
                    onClick={() => openEditProjectDrawer(drawer.data)}
                    className="btn-rose-gradient px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Edit Project
                  </button>
                )}
                {drawer.type === 'category-form' && (
                  <button
                    type="submit"
                    form="drawer-category-form"
                    className="btn-rose-gradient px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Add Category
                  </button>
                )}
                {drawer.type === 'article-form' && (
                  <button
                    type="submit"
                    form="drawer-article-form"
                    className="btn-rose-gradient px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Publish Article
                  </button>
                )}
                {drawer.type === 'testimonial-form' && (
                  <button
                    type="submit"
                    form="drawer-testimonial-form"
                    className="btn-rose-gradient px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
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
