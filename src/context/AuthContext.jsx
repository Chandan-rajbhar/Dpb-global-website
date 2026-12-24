import { createContext, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../services/supabase';

const AuthContext = createContext(null);

const LOCAL_USERS_KEY = 'pc_local_users_v1';
const LOCAL_SESSION_KEY = 'pc_local_session_v1';
const LOCAL_SAVED_KEY = 'pc_local_saved_v1';
const LOCAL_PAYMENTS_KEY = 'pc_local_payments_v1';
const LOCAL_NOTIFICATIONS_KEY = 'pc_local_notifications_v1';

const DEFAULT_DEMO_USERS = [
  {
    id: 'user-demo-1',
    email: 'consultant@projectcalls.com',
    password: 'Password123!',
    full_name: 'Maya Baptiste',
    company_name: 'Baptiste Advisory Group',
    role: 'user',
    plan: 'basic',
    subscription_status: 'active',
    renewal_date: null,
    newsletter_enabled: true,
    project_alerts_enabled: true,
    alert_categories: ['Consulting / Advisory', 'Services'],
  },
  {
    id: 'admin-demo-1',
    email: 'admin@projectcalls.com',
    password: 'AdminPassword123!',
    full_name: 'Project Calls Admin',
    company_name: 'Project Calls Caribbean',
    role: 'admin',
    plan: 'premium_yearly',
    subscription_status: 'active',
    renewal_date: '2027-12-24',
    newsletter_enabled: true,
    project_alerts_enabled: true,
    alert_categories: ['Consulting / Advisory', 'Procurement', 'Services', 'Works'],
  },
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'New Consulting Opportunity in Barbados',
    message: 'CDB-TA-2026-041: Climate-Resilient Coastal Infrastructure Advisory Services is now open.',
    type: 'project_alert',
    is_read: false,
    link: '/projects/proj-1',
    created_at: '2026-12-18T10:00:00Z',
  },
  {
    id: 'notif-2',
    title: 'Welcome to Project Calls',
    message: 'Explore regional tenders, save opportunities, and customize your Monday & Thursday alert preferences.',
    type: 'announcement',
    is_read: false,
    link: '/dashboard/newsletter',
    created_at: '2026-12-15T09:00:00Z',
  },
];

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savedProjectIds, setSavedProjectIds] = useState([]);
  const [payments, setPayments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [authModalMode, setAuthModalMode] = useState(null); // null | 'login' | 'signup'

  const openAuthModal = (mode = 'login') => setAuthModalMode(mode);
  const closeAuthModal = () => setAuthModalMode(null);

  // Initialize users & session
  useEffect(() => {
    async function init() {
      if (isSupabaseConfigured && supabase) {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          await loadSupabaseProfile(session.user);
        }
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
          if (nextSession?.user) {
            await loadSupabaseProfile(nextSession.user);
          } else {
            setUser(null);
            setSavedProjectIds([]);
            setPayments([]);
            setNotifications([]);
          }
        });
        setLoading(false);
        return () => subscription.unsubscribe();
      } else {
        const existingUsers = readLocal(LOCAL_USERS_KEY, null);
        if (!existingUsers) {
          localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(DEFAULT_DEMO_USERS));
        }
        const sessionUser = readLocal(LOCAL_SESSION_KEY, null);
        if (sessionUser) {
          setUser(sessionUser);
          setSavedProjectIds(readLocal(`${LOCAL_SAVED_KEY}_${sessionUser.id}`, ['proj-1', 'proj-4']));
          setPayments(readLocal(`${LOCAL_PAYMENTS_KEY}_${sessionUser.id}`, []));
          setNotifications(
            readLocal(`${LOCAL_NOTIFICATIONS_KEY}_${sessionUser.id}`, DEFAULT_NOTIFICATIONS)
          );
        }
        setLoading(false);
      }
    }
    init();
  }, []);

  async function loadSupabaseProfile(authUser) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .single();

    const { data: sub } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', authUser.id)
      .single();

    const { data: saved } = await supabase
      .from('saved_projects')
      .select('project_id')
      .eq('user_id', authUser.id);

    const { data: pay } = await supabase
      .from('payment_records')
      .select('*')
      .eq('user_id', authUser.id)
      .order('created_at', { ascending: false });

    const { data: notifs } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', authUser.id)
      .order('created_at', { ascending: false });

    setUser({
      id: authUser.id,
      email: authUser.email,
      full_name: profile?.full_name || authUser.user_metadata?.full_name || 'Member',
      company_name: profile?.company_name || '',
      role: profile?.role || 'user',
      plan: sub?.plan || 'basic',
      subscription_status: sub?.status || 'active',
      renewal_date: sub?.current_period_end || null,
      newsletter_enabled: profile?.newsletter_enabled ?? true,
      project_alerts_enabled: profile?.project_alerts_enabled ?? true,
      alert_categories: profile?.alert_categories || [
        'Consulting / Advisory',
        'Procurement',
        'Services',
        'Works',
      ],
    });
    setSavedProjectIds((saved || []).map((s) => s.project_id));
    setPayments(pay || []);
    setNotifications(notifs || []);
  }

  async function login({ email, password }) {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await loadSupabaseProfile(data.user);
      return data.user;
    }

    const users = readLocal(LOCAL_USERS_KEY, DEFAULT_DEMO_USERS);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      throw new Error('Invalid email or password. Try consultant@projectcalls.com / Password123!');
    }
    const safeUser = { ...found };
    delete safeUser.password;
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(safeUser));
    setUser(safeUser);
    setSavedProjectIds(readLocal(`${LOCAL_SAVED_KEY}_${safeUser.id}`, ['proj-1']));
    setPayments(readLocal(`${LOCAL_PAYMENTS_KEY}_${safeUser.id}`, []));
    setNotifications(
      readLocal(`${LOCAL_NOTIFICATIONS_KEY}_${safeUser.id}`, DEFAULT_NOTIFICATIONS)
    );
    return safeUser;
  }

  async function signup({ fullName, companyName, email, password }) {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, company_name: companyName || '' },
        },
      });
      if (error) throw error;
      if (data.user) {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          full_name: fullName,
          company_name: companyName || '',
          email,
          role: 'user',
        });
        await supabase.from('subscriptions').upsert({
          user_id: data.user.id,
          plan: 'basic',
          status: 'active',
        });
        await loadSupabaseProfile(data.user);
      }
      return data.user;
    }

    const users = readLocal(LOCAL_USERS_KEY, DEFAULT_DEMO_USERS);
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      id: `user-${Date.now()}`,
      email,
      password,
      full_name: fullName,
      company_name: companyName || '',
      role: 'user',
      plan: 'basic',
      subscription_status: 'active',
      renewal_date: null,
      newsletter_enabled: true,
      project_alerts_enabled: true,
      alert_categories: ['Consulting / Advisory', 'Procurement', 'Services', 'Works'],
    };
    const updatedUsers = [...users, newUser];
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(updatedUsers));
    const safeUser = { ...newUser };
    delete safeUser.password;
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(safeUser));
    setUser(safeUser);
    setSavedProjectIds([]);
    setPayments([]);
    setNotifications(DEFAULT_NOTIFICATIONS);
    localStorage.setItem(
      `${LOCAL_NOTIFICATIONS_KEY}_${safeUser.id}`,
      JSON.stringify(DEFAULT_NOTIFICATIONS)
    );
    return safeUser;
  }

  async function logout() {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(LOCAL_SESSION_KEY);
    setUser(null);
    setSavedProjectIds([]);
    setPayments([]);
    setNotifications([]);
  }

  async function sendPasswordReset(email) {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      });
      if (error) throw error;
      return true;
    }
    const users = readLocal(LOCAL_USERS_KEY, DEFAULT_DEMO_USERS);
    if (!users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('No account found with that email address.');
    }
    return true;
  }

  async function updateProfile(updates) {
    if (!user) return;
    const nextUser = { ...user, ...updates };
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: nextUser.full_name,
          company_name: nextUser.company_name,
          newsletter_enabled: nextUser.newsletter_enabled,
          project_alerts_enabled: nextUser.project_alerts_enabled,
          alert_categories: nextUser.alert_categories,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);
      if (error) throw error;
    } else {
      const users = readLocal(LOCAL_USERS_KEY, DEFAULT_DEMO_USERS);
      const updatedUsers = users.map((u) => (u.id === user.id ? { ...u, ...updates } : u));
      localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(updatedUsers));
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(nextUser));
    }
    setUser(nextUser);
  }

  async function toggleSavedProject(projectId) {
    if (!user) return false;
    const exists = savedProjectIds.includes(projectId);
    const next = exists
      ? savedProjectIds.filter((id) => id !== projectId)
      : [...savedProjectIds, projectId];

    if (isSupabaseConfigured && supabase) {
      if (exists) {
        await supabase
          .from('saved_projects')
          .delete()
          .eq('user_id', user.id)
          .eq('project_id', projectId);
      } else {
        await supabase.from('saved_projects').insert({ user_id: user.id, project_id: projectId });
      }
    } else {
      localStorage.setItem(`${LOCAL_SAVED_KEY}_${user.id}`, JSON.stringify(next));
    }
    setSavedProjectIds(next);
    return !exists;
  }

  async function markNotificationRead(id) {
    if (!user) return;
    const next = notifications.map((n) => (n.id === id ? { ...n, is_read: true } : n));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('notifications').update({ is_read: true }).eq('id', id);
    } else {
      localStorage.setItem(`${LOCAL_NOTIFICATIONS_KEY}_${user.id}`, JSON.stringify(next));
    }
    setNotifications(next);
  }

  async function markAllNotificationsRead() {
    if (!user) return;
    const next = notifications.map((n) => ({ ...n, is_read: true }));
    if (isSupabaseConfigured && supabase) {
      await supabase.from('notifications').update({ is_read: true }).eq('user_id', user.id);
    } else {
      localStorage.setItem(`${LOCAL_NOTIFICATIONS_KEY}_${user.id}`, JSON.stringify(next));
    }
    setNotifications(next);
  }

  async function activateVerifiedSubscription({ plan, paypalSubscriptionId }) {
    if (!user) return;
    const amount = plan === 'premium_yearly' ? 199.0 : 20.0;
    const renewal = new Date();
    if (plan === 'premium_yearly') {
      renewal.setFullYear(renewal.getFullYear() + 1);
    } else {
      renewal.setMonth(renewal.getMonth() + 1);
    }
    const renewalIso = renewal.toISOString().split('T')[0];

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.functions.invoke('verify-paypal-subscription', {
        body: { subscriptionId: paypalSubscriptionId, plan, userId: user.id },
      });
      if (error) throw error;
      await loadSupabaseProfile({ id: user.id, email: user.email });
      return;
    }

    const nextUser = {
      ...user,
      plan,
      subscription_status: 'active',
      renewal_date: renewalIso,
    };
    const newPayment = {
      id: `pay-${Date.now()}`,
      amount,
      currency: 'USD',
      plan,
      status: 'completed',
      paypal_order_id: paypalSubscriptionId,
      created_at: new Date().toISOString(),
    };
    const nextPayments = [newPayment, ...payments];
    const nextNotifs = [
      {
        id: `notif-${Date.now()}`,
        title: 'Subscription Upgraded',
        message: `Your ${plan === 'premium_yearly' ? 'Premium Yearly' : 'Premium Monthly'} plan is now active.`,
        type: 'subscription',
        is_read: false,
        link: '/dashboard/subscription',
        created_at: new Date().toISOString(),
      },
      ...notifications,
    ];
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(nextUser));
    localStorage.setItem(`${LOCAL_PAYMENTS_KEY}_${user.id}`, JSON.stringify(nextPayments));
    localStorage.setItem(`${LOCAL_NOTIFICATIONS_KEY}_${user.id}`, JSON.stringify(nextNotifs));
    setUser(nextUser);
    setPayments(nextPayments);
    setNotifications(nextNotifs);
  }

  async function cancelSubscription() {
    if (!user) return;
    if (isSupabaseConfigured && supabase) {
      await supabase
        .from('subscriptions')
        .update({ status: 'cancelled', plan: 'basic', updated_at: new Date().toISOString() })
        .eq('user_id', user.id);
    }
    const nextUser = {
      ...user,
      plan: 'basic',
      subscription_status: 'cancelled',
      renewal_date: null,
    };
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  }

  const isPremium =
    user?.plan === 'premium_monthly' ||
    user?.plan === 'premium_yearly' ||
    user?.role === 'admin';

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isPremium,
        isAdmin,
        savedProjectIds,
        payments,
        notifications,
        login,
        signup,
        logout,
        sendPasswordReset,
        updateProfile,
        toggleSavedProject,
        markNotificationRead,
        markAllNotificationsRead,
        activateVerifiedSubscription,
        cancelSubscription,
        authModalMode,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
