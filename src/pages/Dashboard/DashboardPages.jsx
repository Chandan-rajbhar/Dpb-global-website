import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { StaggerContainer, StaggerItem } from '../../components/animations/MotionPrimitives';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Bookmark,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Sparkles,
  Trash2,
} from 'lucide-react';
import ProjectCard from '../../components/cards/ProjectCard';
import PayPalSubscriptionButton from '../../components/forms/PayPalSubscriptionButton';
import { TENDER_RESOURCES } from '../../data/seedData';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

export function DashboardOverview() {
  const { user, isPremium, savedProjectIds, notifications } = useAuth();
  const { projects } = useData();

  const recentProjects = projects.slice(0, 3);
  const unreadNotifs = notifications.filter((n) => !n.is_read).slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] bg-gradient-to-r from-[#F8E9E9] to-[#FFF9F5] border border-[#EADBDD] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
            Welcome Back
          </span>
          <h1 className="font-serif text-3xl font-semibold text-[#292526]">
            Hello, {user?.full_name}
          </h1>
          <p className="text-sm text-[#292526]/75">
            Current Plan:{' '}
            <strong className="capitalize text-[#B64F76]">
              {user?.plan?.replace('_', ' ')}
            </strong>{' '}
            • {savedProjectIds.length} Saved Projects
          </p>
        </div>

        {!isPremium && (
          <Link
            to="/dashboard/subscription"
            className="btn-rose-gradient px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4" />
            Upgrade to Premium
          </Link>
        )}
      </div>

      {/* Stats */}
      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StaggerItem>
          <motion.div whileHover={{ y: -4 }} className="editorial-card p-6 space-y-1">
            <p className="text-xs uppercase tracking-wider text-[#292526]/60 font-semibold">
              Subscription Plan
            </p>
            <p className="font-serif text-2xl font-semibold text-[#292526] capitalize">
              {user?.plan?.replace('_', ' ')}
            </p>
          </motion.div>
        </StaggerItem>
        <StaggerItem>
          <motion.div whileHover={{ y: -4 }} className="editorial-card p-6 space-y-1">
            <p className="text-xs uppercase tracking-wider text-[#292526]/60 font-semibold">
              Saved Projects
            </p>
            <p className="font-serif text-2xl font-semibold text-[#B64F76]">
              {savedProjectIds.length}
            </p>
          </motion.div>
        </StaggerItem>
        <StaggerItem>
          <motion.div whileHover={{ y: -4 }} className="editorial-card p-6 space-y-1">
            <p className="text-xs uppercase tracking-wider text-[#292526]/60 font-semibold">
              Unread Alerts
            </p>
            <p className="font-serif text-2xl font-semibold text-[#292526]">{unreadNotifs.length}</p>
          </motion.div>
        </StaggerItem>
      </StaggerContainer>

      {/* Latest Notifications */}
      <div className="editorial-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-[#292526]">Latest Notifications</h2>
          <Link
            to="/dashboard/notifications"
            className="text-xs font-semibold text-[#B64F76] hover:underline"
          >
            View All →
          </Link>
        </div>
        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#292526]">{n.title}</p>
                  <p className="text-xs text-[#292526]/70">{n.message}</p>
                </div>
                {!n.is_read && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B64F76] shrink-0 mt-1.5" />
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#292526]/65">No notifications yet.</p>
        )}
      </div>

      {/* Recent Projects */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-[#292526]">Recent Projects</h2>
          <Link
            to="/dashboard/projects"
            className="text-sm font-semibold text-[#B64F76] hover:underline"
          >
            Browse All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function DashboardBrowseProjects() {
  const { projects } = useData();
  const [search, setSearch] = useState('');

  const filtered = projects.filter(
    (p) =>
      p.status !== 'draft' &&
      `${p.title} ${p.organization} ${p.location} ${p.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-semibold text-[#292526]">Browse Projects</h1>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Quick filter projects..."
          className="px-4 py-2.5 rounded-full bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76] w-full sm:w-72"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}

export function DashboardSavedProjects() {
  const { savedProjectIds, toggleSavedProject } = useAuth();
  const { projects } = useData();

  const savedList = projects.filter((p) => savedProjectIds.includes(p.id));

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-semibold text-[#292526]">Saved Projects</h1>
      {savedList.length > 0 ? (
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedList.map((p) => (
            <StaggerItem key={p.id}>
              <motion.div
                whileHover={{ y: -4 }}
                className="editorial-card p-6 space-y-4 flex flex-col justify-between h-full"
              >
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#B64F76]">{p.category}</span>
                <h2 className="font-serif text-xl font-semibold text-[#292526]">{p.title}</h2>
                <p className="text-xs text-[#292526]/70">
                  {p.organization} • {p.location}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#EADBDD]">
                <Link
                  to={`/projects/${p.id}`}
                  className="text-sm font-semibold text-[#B64F76] hover:underline inline-flex items-center gap-1"
                >
                  Open Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleSavedProject(p.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-700 hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      ) : (
        <div className="editorial-card p-10 text-center space-y-3">
          <Bookmark className="w-8 h-8 text-[#B64F76]/60 mx-auto" />
          <p className="text-sm text-[#292526]/70">You haven&apos;t bookmarked any projects yet.</p>
          <Link
            to="/dashboard/projects"
            className="btn-rose-gradient inline-block px-6 py-2.5 rounded-full text-sm font-semibold"
          >
            Browse Projects
          </Link>
        </div>
      )}
    </div>
  );
}

export function DashboardSubscription() {
  const { user, payments, cancelSubscription } = useAuth();
  const [upgradeTarget, setUpgradeTarget] = useState(null);
  const [feedback, setFeedback] = useState('');

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl font-semibold text-[#292526]">My Subscription</h1>

      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {feedback}
        </div>
      )}

      <div className="editorial-card p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
              Current Plan
            </span>
            <h2 className="font-serif text-2xl font-semibold text-[#292526] capitalize">
              {user?.plan?.replace('_', ' ')}
            </h2>
            <p className="text-xs text-[#292526]/65">
              Status: <strong className="capitalize">{user?.subscription_status}</strong>
              {user?.renewal_date ? ` • Next Renewal: ${user.renewal_date}` : ''}
            </p>
          </div>

          {user?.plan !== 'basic' && user?.subscription_status === 'active' && (
            <button
              type="button"
              onClick={cancelSubscription}
              className="px-5 py-2.5 rounded-full border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 cursor-pointer"
            >
              Cancel Subscription
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#EADBDD]">
          <div className="p-5 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg font-semibold">Premium Monthly</span>
              <span className="font-bold text-[#B64F76]">$20/mo</span>
            </div>
            <button
              type="button"
              onClick={() => setUpgradeTarget('premium_monthly')}
              className="btn-rose-gradient w-full py-2.5 rounded-full text-xs font-semibold cursor-pointer"
            >
              Select Monthly Plan
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8E9E9] border border-[#B64F76]/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg font-semibold">Premium Yearly (Save 25%)</span>
              <span className="font-bold text-[#B64F76]">$199/yr</span>
            </div>
            <button
              type="button"
              onClick={() => setUpgradeTarget('premium_yearly')}
              className="btn-rose-gradient w-full py-2.5 rounded-full text-xs font-semibold cursor-pointer"
            >
              Select Yearly Plan
            </button>
          </div>
        </div>

        {upgradeTarget && (
          <div className="p-6 rounded-2xl bg-white border border-[#EADBDD] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-semibold text-[#292526]">
                Complete Upgrade ({upgradeTarget === 'premium_yearly' ? '$199/yr' : '$20/mo'})
              </h3>
              <button
                type="button"
                onClick={() => setUpgradeTarget(null)}
                className="text-xs text-[#292526]/60 hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
            <PayPalSubscriptionButton
              plan={upgradeTarget}
              onSuccess={() => {
                setFeedback('Subscription upgraded and verified via PayPal!');
                setUpgradeTarget(null);
              }}
              onError={(msg) => setFeedback(msg)}
            />
          </div>
        )}
      </div>

      {/* Payment History */}
      <div className="editorial-card p-8 space-y-4">
        <div className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-[#B64F76]" />
          <h2 className="font-serif text-xl font-semibold text-[#292526]">Payment History</h2>
        </div>
        {payments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase text-[#292526]/60 border-b border-[#EADBDD]">
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Plan</th>
                  <th className="pb-2">Amount</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EADBDD]/60">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3">{new Date(p.created_at).toLocaleDateString()}</td>
                    <td className="py-3 capitalize">{p.plan.replace('_', ' ')}</td>
                    <td className="py-3">${p.amount} USD</td>
                    <td className="py-3 capitalize text-[#B64F76] font-semibold">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-[#292526]/65">No payments recorded yet.</p>
        )}
      </div>
    </div>
  );
}

export function DashboardNotifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl font-semibold text-[#292526]">Notifications</h1>
        {notifications.some((n) => !n.is_read) && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
          >
            Mark all as read
          </button>
        )}
      </div>

      <StaggerContainer className="space-y-3">
        {notifications.map((n) => (
          <StaggerItem key={n.id}>
            <motion.div
              whileHover={{ y: -2 }}
              className={`editorial-card p-5 flex items-start justify-between gap-4 ${
                n.is_read ? 'opacity-75' : 'border-[#B64F76]/40'
              }`}
            >
            <div className="flex items-start gap-3">
              <Bell className="w-4 h-4 text-[#B64F76] mt-1 shrink-0" />
              <div className="space-y-1">
                <p className="font-semibold text-sm text-[#292526]">{n.title}</p>
                <p className="text-xs text-[#292526]/70">{n.message}</p>
              </div>
            </div>
            {!n.is_read && (
              <button
                type="button"
                onClick={() => markNotificationRead(n.id)}
                className="text-xs font-semibold text-[#B64F76] hover:underline shrink-0 cursor-pointer"
              >
                Mark as read
              </button>
            )}
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}

export function DashboardResources() {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-semibold text-[#292526]">
        Tender Submission Resources
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TENDER_RESOURCES.map((res) => (
          <div key={res.id} className="editorial-card p-6 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              {res.tag}
            </span>
            <h2 className="font-serif text-xl font-semibold text-[#292526]">{res.title}</h2>
            <p className="text-sm text-[#292526]/75 leading-relaxed">{res.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardNewsletterPrefs() {
  const { user, updateProfile } = useAuth();
  const { categories } = useData();
  const [newsletterEnabled, setNewsletterEnabled] = useState(user?.newsletter_enabled ?? true);
  const [alertsEnabled, setAlertsEnabled] = useState(user?.project_alerts_enabled ?? true);
  const [selectedCats, setSelectedCats] = useState(user?.alert_categories || categories);
  const [saved, setSaved] = useState(false);

  function toggleCat(cat) {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  async function handleSave(e) {
    e.preventDefault();
    await updateProfile({
      newsletter_enabled: newsletterEnabled,
      project_alerts_enabled: alertsEnabled,
      alert_categories: selectedCats,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="font-serif text-3xl font-semibold text-[#292526]">Newsletter Preferences</h1>
      <form onSubmit={handleSave} className="editorial-card p-8 space-y-6">
        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <div>
            <p className="font-semibold text-sm text-[#292526]">Weekly Editorial Newsletter</p>
            <p className="text-xs text-[#292526]/65">
              Tender tips, procurement insights, and regional news.
            </p>
          </div>
          <input
            type="checkbox"
            checked={newsletterEnabled}
            onChange={(e) => setNewsletterEnabled(e.target.checked)}
            className="w-5 h-5 accent-[#B64F76]"
          />
        </label>

        <label className="flex items-center justify-between gap-4 cursor-pointer pt-4 border-t border-[#EADBDD]">
          <div>
            <p className="font-semibold text-sm text-[#292526]">
              Monday & Thursday Project Alerts
            </p>
            <p className="text-xs text-[#292526]/65">
              Receive curated new project opportunities by email.
            </p>
          </div>
          <input
            type="checkbox"
            checked={alertsEnabled}
            onChange={(e) => setAlertsEnabled(e.target.checked)}
            className="w-5 h-5 accent-[#B64F76]"
          />
        </label>

        <div className="pt-4 border-t border-[#EADBDD] space-y-3">
          <p className="font-semibold text-sm text-[#292526]">Alert Categories</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {categories.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-xs font-medium cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCats.includes(cat)}
                  onChange={() => toggleCat(cat)}
                  className="accent-[#B64F76]"
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {saved && (
          <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Preferences saved!
          </p>
        )}

        <button
          type="submit"
          className="btn-rose-gradient px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
        >
          Save Preferences
        </button>
      </form>
    </div>
  );
}

export function DashboardProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [companyName, setCompanyName] = useState(user?.company_name || '');
  const [saved, setSaved] = useState(false);

  async function handleSave(e) {
    e.preventDefault();
    await updateProfile({ full_name: fullName, company_name: companyName });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-semibold text-[#292526]">My Profile</h1>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>
      </div>
      <form onSubmit={handleSave} className="editorial-card p-8 space-y-5">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
            Full Name
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
            Company / Consultancy Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
            Email Address
          </label>
          <input
            type="email"
            disabled
            value={user?.email || ''}
            className="w-full px-4 py-3 rounded-2xl bg-[#F8E9E9]/40 border border-[#EADBDD] text-sm text-[#292526]/60 cursor-not-allowed"
          />
        </div>

        {saved && (
          <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Profile updated successfully!
          </p>
        )}

        <button
          type="submit"
          className="btn-rose-gradient px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
