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
  Building2,
  CheckCircle2,
  CreditCard,
  Mail,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import ProjectCard from '../../components/cards/ProjectCard';
import PayPalSubscriptionButton from '../../components/forms/PayPalSubscriptionButton';
import { TENDER_RESOURCES } from '../../data/seedData';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

export function DashboardOverview() {
  const { user, isPremium, savedProjectIds, notifications } = useAuth();
  const { projects } = useData();

  const recentProjects = projects.slice(0, 4);
  const unreadNotifs = notifications.filter((n) => !n.is_read).slice(0, 3);

  const statCards = [
    {
      label: 'Subscription Plan',
      value: user?.plan?.replace('_', ' ') || 'Basic',
      hint: isPremium ? 'Full tender access unlocked' : 'Upgrade for full tender details',
      to: '/dashboard/subscription',
      icon: CreditCard,
      accent: 'text-[#292526]',
    },
    {
      label: 'Saved Projects',
      value: savedProjectIds.length,
      hint: 'Bookmarked opportunities',
      to: '/dashboard/saved',
      icon: Bookmark,
      accent: 'text-[#B64F76]',
    },
    {
      label: 'Unread Alerts',
      value: unreadNotifs.length,
      hint: unreadNotifs.length > 0 ? 'New updates waiting' : 'You are all caught up',
      to: '/dashboard/notifications',
      icon: Bell,
      accent: 'text-[#292526]',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F8E9E9] via-[#FFF9F5] to-[#F8E9E9] border border-[#EADBDD] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B64F76]/12 text-[11px] font-bold uppercase tracking-widest text-[#B64F76]">
            <Sparkles className="w-3 h-3" />
            Welcome Back
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526] tracking-tight">
            Hello, {user?.full_name}
          </h1>
          <p className="text-sm text-[#292526]/75">
            Current Plan:{' '}
            <strong className="capitalize text-[#B64F76]">
              {user?.plan?.replace('_', ' ')}
            </strong>{' '}
            • {savedProjectIds.length} Saved {savedProjectIds.length === 1 ? 'Project' : 'Projects'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <Link
            to="/dashboard/projects"
            className="px-5 py-3 rounded-full text-sm font-semibold bg-white border border-[#EADBDD] text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors inline-flex items-center gap-2"
          >
            Browse Tenders
            <ArrowRight className="w-4 h-4" />
          </Link>
          {!isPremium && (
            <Link
              to="/dashboard/subscription"
              className="btn-rose-gradient px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              Upgrade to Premium
            </Link>
          )}
        </div>
      </div>

      {/* Stats */}
      <StaggerContainer className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <StaggerItem key={stat.label} className="w-full">
              <Link to={stat.to} className="block h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  className="editorial-card p-6 h-full flex items-start justify-between gap-4 hover:border-[#B64F76]/45 transition-colors"
                >
                  <div className="space-y-1.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#292526]/60 font-semibold">
                      {stat.label}
                    </p>
                    <p className={`font-serif text-3xl font-semibold capitalize ${stat.accent}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#292526]/60">{stat.hint}</p>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </motion.div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Latest Notifications */}
      <div className="editorial-card p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <h2 className="font-serif text-xl font-semibold text-[#292526]">
              Latest Notifications
            </h2>
          </div>
          <Link
            to="/dashboard/notifications"
            className="text-xs font-semibold text-[#B64F76] hover:underline inline-flex items-center gap-1"
          >
            View All
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-start justify-between gap-4 hover:border-[#B64F76]/35 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      n.is_read ? 'bg-[#EADBDD]' : 'bg-[#B64F76]'
                    }`}
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#292526]">{n.title}</p>
                    <p className="text-xs text-[#292526]/70 leading-relaxed">{n.message}</p>
                  </div>
                </div>
                {!n.is_read && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F8E9E9] text-[#B64F76] shrink-0">
                    New
                  </span>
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
            className="text-sm font-semibold text-[#B64F76] hover:underline inline-flex items-center gap-1"
          >
            Browse All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
  const [selectedCategory, setSelectedCategory] = useState('All');

  const openProjects = projects.filter((p) => p.status !== 'draft');
  const categories = ['All', ...new Set(openProjects.map((p) => p.category))];

  const filtered = openProjects.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = `${p.title} ${p.organization} ${p.location} ${p.category}`
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">Browse Projects</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8E9E9] text-[#B64F76]">
              {filtered.length} Open
            </span>
          </div>
          <p className="text-sm text-[#292526]/70">
            Explore active consulting, procurement, services, and works tenders across the Caribbean.
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, country, or agency..."
          className="px-4 py-2.5 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76] w-full lg:w-80"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'btn-rose-gradient shadow-xs'
                : 'bg-white border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <div className="editorial-card p-10 text-center space-y-3">
          <p className="font-serif text-xl font-semibold text-[#292526]">No matching projects</p>
          <p className="text-sm text-[#292526]/65">
            Try clearing your search or switching to another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedCategory('All');
            }}
            className="btn-rose-gradient px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

export function DashboardSavedProjects() {
  const { savedProjectIds, toggleSavedProject } = useAuth();
  const { projects } = useData();

  const savedList = projects.filter((p) => savedProjectIds.includes(p.id));
  const suggestedProjects = projects.filter((p) => p.status !== 'draft').slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">Saved Projects</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8E9E9] text-[#B64F76]">
              {savedList.length} Saved
            </span>
          </div>
          <p className="text-sm text-[#292526]/70">
            Track bookmarked Caribbean tenders, monitor deadlines, and manage your bid shortlist.
          </p>
        </div>

        <Link
          to="/dashboard/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8E9E9] text-[#B64F76] hover:bg-[#B64F76] hover:text-white text-xs font-semibold transition-colors self-start sm:self-auto shrink-0"
        >
          Browse Projects
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {savedList.length > 0 ? (
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {savedList.map((p) => (
            <StaggerItem key={p.id} className="w-full">
              <motion.div
                whileHover={{ y: -4 }}
                className="editorial-card p-5 space-y-4 flex flex-col justify-between h-full hover:border-[#B64F76]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F8E9E9] text-[#B64F76] truncate">
                      {p.category}
                    </span>
                    {p.deadline && (
                      <span className="text-[11px] font-medium text-[#292526]/65 whitespace-nowrap">
                        Due: {p.deadline}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-lg font-semibold text-[#292526] leading-snug line-clamp-2">
                    {p.title}
                  </h2>
                  <p className="text-xs text-[#292526]/70 truncate">
                    {p.organization} • {p.location}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#EADBDD]">
                  <Link
                    to={`/projects/${p.id}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8E9E9] text-[#B64F76] hover:bg-[#B64F76] hover:text-white text-xs font-semibold transition-colors"
                  >
                    Open Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSavedProject(p.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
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
        <div className="space-y-8">
          <div className="editorial-card p-10 sm:p-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center mx-auto">
              <Bookmark className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="font-serif text-2xl font-semibold text-[#292526]">
                Your shortlist is empty
              </h2>
              <p className="text-sm text-[#292526]/65 leading-relaxed">
                Bookmark consulting, procurement, or works tenders while browsing to compare deadlines and keep key opportunities within reach.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                to="/dashboard/projects"
                className="btn-rose-gradient inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold"
              >
                Browse Open Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dashboard/resources"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors"
              >
                Tender Resources
              </Link>
            </div>
          </div>

          {suggestedProjects.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#292526]">
                    Recommended to Bookmark
                  </h2>
                  <p className="text-xs text-[#292526]/65">
                    Click the bookmark icon on any card to add it to your saved list.
                  </p>
                </div>
                <Link
                  to="/dashboard/projects"
                  className="text-xs font-semibold text-[#B64F76] hover:underline inline-flex items-center gap-1"
                >
                  View All
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {suggestedProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function DashboardSubscription() {
  const { user, payments, cancelSubscription } = useAuth();
  const [upgradeTarget, setUpgradeTarget] = useState(null);
  const [feedback, setFeedback] = useState('');

  const premiumPerks = [
    'Full tender briefs & submission instructions',
    'Direct agency contacts & official source links',
    'Monday & Thursday curated email alerts',
    'Unlimited saved projects & tender resources',
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">My Subscription</h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-semibold capitalize bg-[#F8E9E9] text-[#B64F76]">
              {user?.plan?.replace('_', ' ') || 'Basic'}
            </span>
          </div>
          <p className="text-sm text-[#292526]/70">
            Status: <strong className="capitalize text-[#292526]">{user?.subscription_status}</strong>
            {user?.renewal_date ? ` • Next Renewal: ${user.renewal_date}` : ' • Upgrade anytime for full tender access'}
          </p>
        </div>

        {user?.plan !== 'basic' && user?.subscription_status === 'active' && (
          <button
            type="button"
            onClick={cancelSubscription}
            className="px-5 py-2.5 rounded-full border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 cursor-pointer self-start sm:self-auto"
          >
            Cancel Subscription
          </button>
        )}
      </div>

      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {feedback}
        </div>
      )}

      {/* Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="editorial-card p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#292526]/55">
                  Flexible Billing
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#292526] mt-0.5">
                  Premium Monthly
                </h2>
              </div>
              <div className="text-right">
                <span className="font-serif text-3xl font-bold text-[#B64F76]">$20</span>
                <span className="text-xs text-[#292526]/60"> / month</span>
              </div>
            </div>

            <ul className="space-y-2.5 pt-3 border-t border-[#EADBDD]">
              {premiumPerks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#292526]/80">
                  <CheckCircle2 className="w-4 h-4 text-[#B64F76] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setUpgradeTarget('premium_monthly')}
            className="w-full py-3 rounded-full bg-[#F8E9E9] text-[#B64F76] hover:bg-[#B64F76] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Select Monthly Plan
          </button>
        </div>

        <div className="editorial-card p-6 sm:p-8 border-[#B64F76]/45 bg-gradient-to-br from-[#FFF9F5] to-[#F8E9E9]/55 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#B64F76] text-white text-[10px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  Best Value • Save 25%
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#292526] mt-1.5">
                  Premium Yearly
                </h2>
              </div>
              <div className="text-right">
                <span className="font-serif text-3xl font-bold text-[#B64F76]">$199</span>
                <span className="text-xs text-[#292526]/60"> / year</span>
              </div>
            </div>

            <ul className="space-y-2.5 pt-3 border-t border-[#EADBDD]">
              {premiumPerks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#292526]/80">
                  <CheckCircle2 className="w-4 h-4 text-[#B64F76] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setUpgradeTarget('premium_yearly')}
            className="btn-rose-gradient w-full py-3 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
          >
            Select Yearly Plan
          </button>
        </div>
      </div>

      {upgradeTarget && (
        <div className="editorial-card p-6 sm:p-8 border-[#B64F76]/45 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#292526]">
              Complete Upgrade ({upgradeTarget === 'premium_yearly' ? '$199/yr' : '$20/mo'})
            </h3>
            <button
              type="button"
              onClick={() => setUpgradeTarget(null)}
              className="px-3 py-1 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs font-medium text-[#292526]/70 hover:text-[#B64F76] cursor-pointer"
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

      {/* Payment History */}
      <div className="editorial-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#292526]">Payment History</h2>
            <p className="text-xs text-[#292526]/60">Receipts and billing activity</p>
          </div>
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
          <div className="p-6 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-center space-y-1">
            <p className="text-sm font-medium text-[#292526]">No payments recorded yet</p>
            <p className="text-xs text-[#292526]/60">
              Your PayPal invoices and renewal receipts will appear here once you upgrade.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function DashboardNotifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAuth();
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const visibleNotifications =
    filter === 'unread' ? notifications.filter((n) => !n.is_read) : notifications;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">Notifications</h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                unreadCount > 0
                  ? 'bg-[#B64F76] text-white'
                  : 'bg-[#F8E9E9] text-[#B64F76]'
              }`}
            >
              {unreadCount > 0 ? `${unreadCount} Unread` : 'All caught up'}
            </span>
          </div>
          <p className="text-sm text-[#292526]/70">
            Stay updated on new Caribbean tender calls, saved alerts, and account activity.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8E9E9] text-[#B64F76] hover:bg-[#B64F76] hover:text-white text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark all as read
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2">
        {[
          { id: 'all', label: `All (${notifications.length})` },
          { id: 'unread', label: `Unread (${unreadCount})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              filter === tab.id
                ? 'btn-rose-gradient shadow-xs'
                : 'bg-white border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      {visibleNotifications.length > 0 ? (
        <StaggerContainer className="space-y-3">
          {visibleNotifications.map((n) => (
            <StaggerItem key={n.id} className="w-full">
              <motion.div
                whileHover={{ y: -2 }}
                className={`editorial-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                  n.is_read
                    ? 'opacity-80'
                    : 'border-[#B64F76]/45 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                      n.is_read
                        ? 'bg-[#FFF9F5] border border-[#EADBDD] text-[#292526]/50'
                        : 'bg-[#F8E9E9] text-[#B64F76]'
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {!n.is_read && (
                        <span className="w-2 h-2 rounded-full bg-[#B64F76] shrink-0" />
                      )}
                      <p className="font-semibold text-sm text-[#292526]">{n.title}</p>
                      {!n.is_read && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F8E9E9] text-[#B64F76]">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#292526]/70 leading-relaxed">
                      {n.message}
                    </p>
                    {n.created_at && (
                      <p className="text-[11px] text-[#292526]/45 pt-0.5">
                        {new Date(n.created_at).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-end shrink-0">
                  {!n.is_read ? (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs font-semibold text-[#B64F76] hover:bg-[#B64F76] hover:text-white hover:border-[#B64F76] transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mark as read
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-medium text-[#292526]/55 bg-[#FFF9F5] border border-[#EADBDD]">
                      <CheckCircle2 className="w-3 h-3" />
                      Read
                    </span>
                  )}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      ) : (
        <div className="editorial-card p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center mx-auto">
            <Bell className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl font-semibold text-[#292526]">
            {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
          </h2>
          <p className="text-sm text-[#292526]/65 max-w-md mx-auto">
            {filter === 'unread'
              ? 'You have read all your alerts. Switch to All to review previous updates.'
              : 'New tender calls and account updates will appear here.'}
          </p>
          {filter === 'unread' ? (
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="btn-rose-gradient px-6 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
            >
              Show All Notifications
            </button>
          ) : (
            <Link
              to="/dashboard/projects"
              className="btn-rose-gradient inline-block px-6 py-2.5 rounded-full text-xs font-semibold"
            >
              Browse Projects
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

const RESOURCE_KEY_POINTS = {
  'res-1': [
    'Verify valid Tax Clearance Certificate & NIS/Social Security compliance',
    'Confirm Certificate of Incorporation / Business Registration is current',
    'Include signed Conflict of Interest & Eligibility Declarations',
    'Double-check PDF naming, page limits, and submission timezone',
  ],
  'res-2': [
    'Executive Summary tailored to the contracting agency’s core objectives',
    'Understanding of Terms of Reference (ToR) & Caribbean regional context',
    'Methodology, risk mitigation, and quality assurance framework',
    'Deliverables schedule, Gantt workplan, and Key Experts matrix',
  ],
  'res-3': [
    'Define lead partner responsibilities and single point of contact',
    'Clarify revenue split, invoicing, and liability terms upfront',
    'Combine CVs and past-performance references to meet donor thresholds',
    'Include signed Letter of Association / JV Intent with the bid',
  ],
  'res-4': [
    'Separate professional fee days from reimbursable travel & per diem',
    'Account for regional withholding taxes, VAT/GCT, and bank fees',
    'Align LOE (Level of Effort) days directly with the technical workplan',
    'Present totals clearly in the required tender currency (USD / XCD / BBD)',
  ],
};

export function DashboardResources() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [activeResource, setActiveResource] = useState(null);

  const tags = ['All', ...new Set(TENDER_RESOURCES.map((r) => r.tag))];
  const filteredResources =
    selectedTag === 'All'
      ? TENDER_RESOURCES
      : TENDER_RESOURCES.filter((r) => r.tag === selectedTag);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Tender Submission Resources
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8E9E9] text-[#B64F76]">
              {TENDER_RESOURCES.length} Guides
            </span>
          </div>
          <p className="text-sm text-[#292526]/70">
            Practical checklists, proposal templates, and financial frameworks for Caribbean &amp; multilateral bids.
          </p>
        </div>

        <Link
          to="/dashboard/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8E9E9] text-[#B64F76] hover:bg-[#B64F76] hover:text-white text-xs font-semibold transition-colors self-start sm:self-auto shrink-0"
        >
          Browse Projects
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Tag Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedTag === tag
                ? 'btn-rose-gradient shadow-xs'
                : 'bg-white border border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76] hover:text-[#B64F76]'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Resource Cards */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {filteredResources.map((res, idx) => {
          const isExpanded = activeResource === res.id;
          const points = RESOURCE_KEY_POINTS[res.id] || [];
          return (
            <StaggerItem key={res.id} className="w-full">
              <motion.div
                whileHover={{ y: -4 }}
                className={`editorial-card p-6 h-full flex flex-col justify-between gap-5 transition-colors ${
                  isExpanded ? 'border-[#B64F76]/50 shadow-md' : 'hover:border-[#B64F76]/35'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold">
                      <BookOpen className="w-3.5 h-3.5" />
                      {res.tag}
                    </span>
                    <span className="text-xs font-bold text-[#292526]/35">
                      0{idx + 1}
                    </span>
                  </div>

                  <h2 className="font-serif text-xl font-semibold text-[#292526] leading-snug">
                    {res.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#292526]/70 leading-relaxed">
                    {res.description}
                  </p>

                  {isExpanded && points.length > 0 && (
                    <ul className="pt-3 border-t border-[#EADBDD] space-y-2">
                      {points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs text-[#292526]/80 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B64F76] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveResource(isExpanded ? null : res.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isExpanded
                      ? 'btn-rose-gradient'
                      : 'bg-[#FFF9F5] border border-[#EADBDD] text-[#B64F76] hover:bg-[#F8E9E9]'
                  }`}
                >
                  {isExpanded ? 'Hide Checklist' : 'View Key Points'}
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isExpanded ? 'rotate-90' : ''
                    }`}
                  />
                </button>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Bottom Support Callout */}
      <div className="rounded-[2rem] bg-gradient-to-r from-[#F8E9E9] to-[#FFF9F5] border border-[#EADBDD] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B64F76]">
            Bid Readiness
          </p>
          <h3 className="font-serif text-xl font-semibold text-[#292526]">
            Looking for active tenders to apply these guides?
          </h3>
          <p className="text-xs sm:text-sm text-[#292526]/70">
            Explore open Caribbean consulting, procurement, and works opportunities in your portal.
          </p>
        </div>
        <Link
          to="/dashboard/projects"
          className="btn-rose-gradient px-6 py-3 rounded-full text-xs font-semibold inline-flex items-center gap-2 shrink-0 self-start sm:self-auto"
        >
          Explore Opportunities
          <ArrowRight className="w-4 h-4" />
        </Link>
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
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-semibold text-[#292526]">
              Newsletter Preferences
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8E9E9] text-[#B64F76]">
              {selectedCats.length} {selectedCats.length === 1 ? 'Category' : 'Categories'}
            </span>
          </div>
          <p className="text-sm text-[#292526]/70">
            Customize your weekly editorial digest and Monday &amp; Thursday tender alert emails.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs font-medium text-[#292526]/75 self-start sm:self-auto">
          <Mail className="w-3.5 h-3.5 text-[#B64F76]" />
          <span className="truncate max-w-[220px]">{user?.email}</span>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <form onSubmit={handleSave} className="lg:col-span-2 editorial-card p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#292526]">
              Email Subscriptions
            </h2>

            {/* Toggle Row 1 */}
            <div className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="font-semibold text-sm text-[#292526]">
                  Weekly Editorial Newsletter
                </p>
                <p className="text-xs text-[#292526]/65">
                  Tender tips, procurement insights, and regional news every week.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={newsletterEnabled}
                onClick={() => setNewsletterEnabled((prev) => !prev)}
                className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
                  newsletterEnabled ? 'bg-[#B64F76]' : 'bg-[#EADBDD]'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    newsletterEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Toggle Row 2 */}
            <div className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="font-semibold text-sm text-[#292526]">
                  Monday &amp; Thursday Project Alerts
                </p>
                <p className="text-xs text-[#292526]/65">
                  Receive curated new project opportunities twice a week by email.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={alertsEnabled}
                onClick={() => setAlertsEnabled((prev) => !prev)}
                className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
                  alertsEnabled ? 'bg-[#B64F76]' : 'bg-[#EADBDD]'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    alertsEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Alert Categories */}
          <div className="pt-5 border-t border-[#EADBDD] space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-serif text-lg font-semibold text-[#292526]">
                  Alert Categories
                </p>
                <p className="text-xs text-[#292526]/65">
                  Choose which tender sectors you want included in your alerts.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setSelectedCats(selectedCats.length === categories.length ? [] : categories)
                }
                className="text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer shrink-0"
              >
                {selectedCats.length === categories.length ? 'Clear all' : 'Select all'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((cat) => {
                const isSelected = selectedCats.includes(cat);
                return (
                  <label
                    key={cat}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F8E9E9] border-[#B64F76]/45 text-[#B64F76]'
                        : 'bg-[#FFF9F5] border-[#EADBDD] text-[#292526]/75 hover:border-[#B64F76]/40'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleCat(cat)}
                        className="accent-[#B64F76] w-4 h-4"
                      />
                      {cat}
                    </span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  </label>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div>
              {saved && (
                <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Preferences saved!
                </p>
              )}
            </div>
            <button
              type="submit"
              className="btn-rose-gradient px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </form>

        {/* Right Delivery Summary Card */}
        <aside className="editorial-card p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#292526]">
                Delivery Summary
              </h2>
              <p className="text-xs text-[#292526]/60">Current alert schedule</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
              <span className="text-[#292526]/70">Editorial Digest</span>
              <span className="font-semibold text-[#292526]">
                {newsletterEnabled ? 'Weekly' : 'Paused'}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
              <span className="text-[#292526]/70">Tender Alerts</span>
              <span className="font-semibold text-[#292526]">
                {alertsEnabled ? 'Mon & Thu' : 'Paused'}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
              <span className="text-[#292526]/70">Active Sectors</span>
              <span className="font-semibold text-[#B64F76]">
                {selectedCats.length} of {categories.length}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8E9E9]/60 border border-[#EADBDD] text-xs text-[#292526]/75 leading-relaxed">
            Alerts are dispatched to <strong className="text-[#292526]">{user?.email}</strong>. You
            can update your sectors anytime.
          </div>
        </aside>
      </div>
    </div>
  );
}

export function DashboardProfile() {
  const { user, isPremium, savedProjectIds, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [companyName, setCompanyName] = useState(user?.company_name || '');
  const [saved, setSaved] = useState(false);

  const initials = (fullName || user?.full_name || 'M')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  async function handleSave(e) {
    e.preventDefault();
    await updateProfile({ full_name: fullName, company_name: companyName });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="editorial-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-serif text-3xl font-semibold text-[#292526]">My Profile</h1>
          <p className="text-sm text-[#292526]/70">
            Manage your member identity, consultancy details, and account information.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-xs font-semibold text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors cursor-pointer self-start sm:self-auto"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>
      </div>

      {/* 2-Column Profile Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Member Identity Card */}
        <aside className="editorial-card p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B64F76] to-[#983B5E] text-white font-serif text-2xl font-semibold flex items-center justify-center shrink-0 shadow-sm">
              {initials}
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="font-serif text-xl font-semibold text-[#292526] truncate">
                {fullName || user?.full_name}
              </p>
              <p className="text-xs text-[#292526]/65 truncate">
                {companyName || 'Independent Consultant'}
              </p>
              <span className="inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full bg-[#F8E9E9] text-[#B64F76] text-[11px] font-semibold capitalize">
                <ShieldCheck className="w-3 h-3" />
                {user?.plan?.replace('_', ' ') || 'Basic'} Plan
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#EADBDD] text-xs">
            <div className="p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
              <span className="text-[#292526]/65 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B64F76]" />
                Account Email
              </span>
              <span className="font-medium text-[#292526] truncate max-w-[150px]">
                {user?.email}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] flex items-center justify-between">
              <span className="text-[#292526]/65 flex items-center gap-2">
                <Bookmark className="w-3.5 h-3.5 text-[#B64F76]" />
                Saved Projects
              </span>
              <span className="font-semibold text-[#B64F76]">{savedProjectIds.length}</span>
            </div>
          </div>

          {!isPremium && (
            <Link
              to="/dashboard/subscription"
              className="btn-rose-gradient w-full py-2.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Upgrade to Premium
            </Link>
          )}
        </aside>

        {/* Right Edit Form */}
        <form onSubmit={handleSave} className="lg:col-span-2 editorial-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-t-0 border-b border-[#EADBDD]">
            <div className="w-9 h-9 rounded-xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#292526]">
                Account Details
              </h2>
              <p className="text-xs text-[#292526]/60">
                Keep your display name and organization up to date.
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
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#B64F76]" />
                Company / Consultancy Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Baptiste Advisory Group"
                className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
              />
            </div>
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
            <p className="text-[11px] text-[#292526]/55">
              Your login email is verified and cannot be changed here.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#EADBDD]">
            <div>
              {saved && (
                <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 pt-3">
                  <CheckCircle2 className="w-4 h-4" />
                  Profile updated successfully!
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
  );
}
