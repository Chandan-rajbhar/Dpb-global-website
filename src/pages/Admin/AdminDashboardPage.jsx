import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Briefcase,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  Quote,
  ShieldCheck,
  Tag,
  Trash2,
  Users,
} from 'lucide-react';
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
];

export default function AdminDashboardPage() {
  const { logout } = useAuth();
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

  // Project Form State
  const [editingProject, setEditingProject] = useState(null);
  const [projForm, setProjForm] = useState({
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
  });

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

  const localUsers = (() => {
    try {
      const raw = localStorage.getItem('pc_local_users_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  })();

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
    setEditingProject(null);
    setProjForm({
      reference_number: '',
      title: '',
      organization: '',
      location: 'Barbados',
      category: categories[0] || 'Consulting / Advisory',
      deadline: '',
      status: 'open',
      is_remote: false,
      is_premium_only: true,
      short_description: '',
      full_description: '',
      submission_instructions: '',
      source_url: '',
    });
  }

  function startEditProject(p) {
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
  }

  async function handleTestimonialSubmit(e) {
    e.preventDefault();
    await saveTestimonial(testForm);
    setTestForm({ author_name: '', designation: '', quote: '' });
  }

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 shrink-0 bg-[#292526] text-white p-6 flex flex-col justify-between gap-6">
        <div className="space-y-8">
          <BrandLogo light size="sm" />
          <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-colors cursor-pointer text-left ${
                    activeTab === t.id
                      ? 'bg-[#B64F76] text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-white/15 flex items-center justify-between lg:flex-col lg:items-stretch gap-3">
          <Link to="/" className="text-xs text-[#F8E9E9] hover:underline">
            ← View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 text-xs text-rose-300 hover:text-white cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout Admin
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-10 max-w-6xl w-full mx-auto space-y-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Admin Control Center
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="editorial-card p-6 space-y-1">
                <p className="text-xs uppercase text-[#292526]/60 font-semibold">Total Projects</p>
                <p className="font-serif text-3xl font-semibold text-[#B64F76]">
                  {projects.length}
                </p>
              </div>
              <div className="editorial-card p-6 space-y-1">
                <p className="text-xs uppercase text-[#292526]/60 font-semibold">Articles</p>
                <p className="font-serif text-3xl font-semibold text-[#292526]">
                  {articles.length}
                </p>
              </div>
              <div className="editorial-card p-6 space-y-1">
                <p className="text-xs uppercase text-[#292526]/60 font-semibold">
                  Newsletter Subs
                </p>
                <p className="font-serif text-3xl font-semibold text-[#292526]">
                  {newsletterSubscribers.length}
                </p>
              </div>
              <div className="editorial-card p-6 space-y-1">
                <p className="text-xs uppercase text-[#292526]/60 font-semibold">
                  Contact Inquiries
                </p>
                <p className="font-serif text-3xl font-semibold text-[#B64F76]">
                  {contactInquiries.length}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-8">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Manage Projects & Deadlines
            </h1>

            <form onSubmit={handleProjectSubmit} className="editorial-card p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#292526]">
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                  placeholder="Project Title"
                  value={projForm.title}
                  onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm sm:col-span-2"
                />
                <input
                  required
                  placeholder="Issuing Organization"
                  value={projForm.organization}
                  onChange={(e) => setProjForm({ ...projForm, organization: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                />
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
                <input
                  placeholder="Official Source URL"
                  value={projForm.source_url}
                  onChange={(e) => setProjForm({ ...projForm, source_url: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                />
              </div>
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
                rows={3}
                placeholder="Full detailed description..."
                value={projForm.full_description}
                onChange={(e) =>
                  setProjForm({ ...projForm, full_description: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
              />
              <div className="flex flex-wrap items-center gap-6 text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={projForm.is_remote}
                    onChange={(e) => setProjForm({ ...projForm, is_remote: e.target.checked })}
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
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {editingProject ? 'Update Project' : 'Publish Project'}
                </button>
                {editingProject && (
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-5 py-2.5 rounded-full border border-[#EADBDD] text-sm cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="editorial-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#B64F76]">
                      {p.reference_number} • {p.category} • {p.status}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-[#292526]">{p.title}</h3>
                    <p className="text-xs text-[#292526]/65">
                      {p.organization} ({p.location}) • Deadline: {p.deadline || 'N/A'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditProject(p)}
                      className="px-4 py-1.5 rounded-full border border-[#EADBDD] text-xs font-semibold hover:border-[#B64F76] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProject(p.id)}
                      className="p-2 rounded-full text-rose-700 hover:bg-rose-50 cursor-pointer"
                      aria-label="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="space-y-6 max-w-2xl">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Project Categories
            </h1>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="New category name..."
                className="flex-1 px-4 py-2.5 rounded-full bg-white border border-[#EADBDD] text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  addCategory(newCategory);
                  setNewCategory('');
                }}
                className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {categories.map((cat) => (
                <div
                  key={cat}
                  className="editorial-card px-5 py-3.5 flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-[#292526]">{cat}</span>
                  <button
                    type="button"
                    onClick={() => removeCategory(cat)}
                    className="text-xs text-rose-700 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'articles' && (
          <div className="space-y-8">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Manage Articles & News
            </h1>
            <form onSubmit={handleArticleSubmit} className="editorial-card p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  required
                  placeholder="Article Title"
                  value={artForm.title}
                  onChange={(e) => setArtForm({ ...artForm, title: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm sm:col-span-2"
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
              </div>
              <input
                required
                placeholder="Short excerpt..."
                value={artForm.excerpt}
                onChange={(e) => setArtForm({ ...artForm, excerpt: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Full article content..."
                value={artForm.content}
                onChange={(e) => setArtForm({ ...artForm, content: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
              />
              <button
                type="submit"
                className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Publish Article
              </button>
            </form>

            <div className="space-y-3">
              {articles.map((a) => (
                <div
                  key={a.id}
                  className="editorial-card p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#B64F76]">{a.category}</span>
                    <h3 className="font-serif text-lg font-semibold text-[#292526]">{a.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteArticle(a.id)}
                    className="p-2 text-rose-700 hover:bg-rose-50 rounded-full cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'subscribers' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Newsletter Subscribers ({newsletterSubscribers.length})
            </h1>
            <div className="editorial-card overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8E9E9]/50 text-xs uppercase text-[#292526]/70">
                  <tr>
                    <th className="p-4">Email</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Subscribed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EADBDD]">
                  {newsletterSubscribers.map((s) => (
                    <tr key={s.id}>
                      <td className="p-4 font-medium">{s.email}</td>
                      <td className="p-4 capitalize text-[#B64F76]">{s.status}</td>
                      <td className="p-4 text-[#292526]/65">
                        {new Date(s.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Contact Inquiries ({contactInquiries.length})
            </h1>
            {contactInquiries.length > 0 ? (
              <div className="space-y-4">
                {contactInquiries.map((inq) => (
                  <div key={inq.id} className="editorial-card p-6 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold text-[#292526]">
                        {inq.subject}
                      </h3>
                      <div className="w-36">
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
                      </div>
                    </div>
                    <p className="text-xs text-[#292526]/65">
                      From: {inq.full_name} ({inq.email})
                    </p>
                    <p className="text-sm text-[#292526]/80">{inq.message}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="editorial-card p-8 text-sm text-[#292526]/65">
                No contact inquiries submitted yet.
              </div>
            )}
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="space-y-8">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Manage Testimonials
            </h1>
            <form onSubmit={handleTestimonialSubmit} className="editorial-card p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Author Name"
                  value={testForm.author_name}
                  onChange={(e) => setTestForm({ ...testForm, author_name: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                />
                <input
                  required
                  placeholder="Designation / Company"
                  value={testForm.designation}
                  onChange={(e) => setTestForm({ ...testForm, designation: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Testimonial quote..."
                value={testForm.quote}
                onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9F5] border border-[#EADBDD] text-sm"
              />
              <button
                type="submit"
                className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Add Testimonial
              </button>
            </form>

            <div className="space-y-3">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="editorial-card p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm italic text-[#292526]/85">“{t.quote}”</p>
                    <p className="text-xs font-semibold text-[#B64F76]">
                      {t.author_name} — {t.designation}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteTestimonial(t.id)}
                    className="p-2 text-rose-700 hover:bg-rose-50 rounded-full cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Users & Subscriptions
            </h1>
            <div className="editorial-card overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8E9E9]/50 text-xs uppercase text-[#292526]/70">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Plan</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EADBDD]">
                  {localUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="p-4 font-medium">{u.full_name}</td>
                      <td className="p-4">{u.email}</td>
                      <td className="p-4 capitalize">{u.role}</td>
                      <td className="p-4 capitalize text-[#B64F76] font-semibold">
                        {u.plan?.replace('_', ' ')}
                      </td>
                      <td className="p-4 capitalize">{u.subscription_status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
