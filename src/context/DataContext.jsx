import { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ARTICLES,
  INITIAL_FAQS,
  INITIAL_PROJECTS,
  INITIAL_TESTIMONIALS,
  PROJECT_CATEGORIES,
} from '../data/seedData';
import { isSupabaseConfigured, supabase } from '../services/supabase';

const DataContext = createContext(null);

const KEYS = {
  PROJECTS: 'pc_projects_v1',
  CATEGORIES: 'pc_categories_v1',
  ARTICLES: 'pc_articles_v1',
  TESTIMONIALS: 'pc_testimonials_v1',
  NEWSLETTER: 'pc_newsletter_v1',
  INQUIRIES: 'pc_inquiries_v1',
};

function loadOrSeed(key, seed) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
    localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  } catch {
    return seed;
  }
}

export function DataProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState(PROJECT_CATEGORIES);
  const [articles, setArticles] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs] = useState(INITIAL_FAQS);
  const [newsletterSubscribers, setNewsletterSubscribers] = useState([]);
  const [contactInquiries, setContactInquiries] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    async function loadAll() {
      if (isSupabaseConfigured && supabase) {
        try {
          const [projRes, catRes, artRes, testRes, newsRes, inqRes] = await Promise.all([
            supabase.from('projects').select('*').order('published_date', { ascending: false }),
            supabase.from('project_categories').select('name'),
            supabase.from('articles').select('*').order('published_date', { ascending: false }),
            supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
            supabase.from('newsletter_subscribers').select('*').order('created_at', { ascending: false }),
            supabase.from('contact_inquiries').select('*').order('created_at', { ascending: false }),
          ]);

          setProjects(projRes.data?.length ? projRes.data : INITIAL_PROJECTS);
          setCategories(
            catRes.data?.length ? catRes.data.map((c) => c.name) : PROJECT_CATEGORIES
          );
          setArticles(artRes.data?.length ? artRes.data : INITIAL_ARTICLES);
          setTestimonials(testRes.data?.length ? testRes.data : INITIAL_TESTIMONIALS);
          setNewsletterSubscribers(newsRes.data || []);
          setContactInquiries(inqRes.data || []);
        } catch {
          setProjects(loadOrSeed(KEYS.PROJECTS, INITIAL_PROJECTS));
          setCategories(loadOrSeed(KEYS.CATEGORIES, PROJECT_CATEGORIES));
          setArticles(loadOrSeed(KEYS.ARTICLES, INITIAL_ARTICLES));
          setTestimonials(loadOrSeed(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS));
        }
      } else {
        setProjects(loadOrSeed(KEYS.PROJECTS, INITIAL_PROJECTS));
        setCategories(loadOrSeed(KEYS.CATEGORIES, PROJECT_CATEGORIES));
        setArticles(loadOrSeed(KEYS.ARTICLES, INITIAL_ARTICLES));
        setTestimonials(loadOrSeed(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS));
        setNewsletterSubscribers(
          loadOrSeed(KEYS.NEWSLETTER, [
            { id: 'sub-1', email: 'consultant@projectcalls.com', status: 'subscribed', created_at: '2026-12-10T12:00:00Z' },
          ])
        );
        setContactInquiries(loadOrSeed(KEYS.INQUIRIES, []));
      }
      setDataLoading(false);
    }
    loadAll();
  }, []);

  // --- Public Submissions ---
  async function subscribeNewsletter(email) {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) throw new Error('Please enter a valid email address.');

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .upsert({ email: cleanEmail, status: 'subscribed' }, { onConflict: 'email' });
      if (error) throw error;
    }

    const exists = newsletterSubscribers.some((s) => s.email.toLowerCase() === cleanEmail);
    if (!exists) {
      const next = [
        { id: `sub-${Date.now()}`, email: cleanEmail, status: 'subscribed', created_at: new Date().toISOString() },
        ...newsletterSubscribers,
      ];
      setNewsletterSubscribers(next);
      localStorage.setItem(KEYS.NEWSLETTER, JSON.stringify(next));
    }
    return true;
  }

  async function submitContactInquiry({ fullName, email, subject, message }) {
    const entry = {
      id: `inq-${Date.now()}`,
      full_name: fullName,
      email,
      subject,
      message,
      status: 'new',
      created_at: new Date().toISOString(),
    };
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('contact_inquiries').insert({
        full_name: fullName,
        email,
        subject,
        message,
      });
      if (error) throw error;
    }
    const next = [entry, ...contactInquiries];
    setContactInquiries(next);
    localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(next));
    return entry;
  }

  // --- Admin CRUD: Projects ---
  async function saveProject(projectData) {
    if (projectData.id) {
      if (isSupabaseConfigured && supabase) {
        await supabase.from('projects').update(projectData).eq('id', projectData.id);
      }
      const next = projects.map((p) => (p.id === projectData.id ? { ...p, ...projectData } : p));
      setProjects(next);
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(next));
      return projectData;
    } else {
      const created = {
        ...projectData,
        id: `proj-${Date.now()}`,
        published_date: projectData.published_date || new Date().toISOString().split('T')[0],
      };
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.from('projects').insert(created).select().single();
        if (data) created.id = data.id;
      }
      const next = [created, ...projects];
      setProjects(next);
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(next));
      return created;
    }
  }

  async function deleteProject(id) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('projects').delete().eq('id', id);
    }
    const next = projects.filter((p) => p.id !== id);
    setProjects(next);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(next));
  }

  // --- Admin CRUD: Categories ---
  async function addCategory(name) {
    const clean = name.trim();
    if (!clean || categories.includes(clean)) return;
    if (isSupabaseConfigured && supabase) {
      await supabase.from('project_categories').insert({
        name: clean,
        slug: clean.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      });
    }
    const next = [...categories, clean];
    setCategories(next);
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(next));
  }

  async function removeCategory(name) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('project_categories').delete().eq('name', name);
    }
    const next = categories.filter((c) => c !== name);
    setCategories(next);
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(next));
  }

  // --- Admin CRUD: Articles ---
  async function saveArticle(articleData) {
    if (articleData.id) {
      if (isSupabaseConfigured && supabase) {
        await supabase.from('articles').update(articleData).eq('id', articleData.id);
      }
      const next = articles.map((a) => (a.id === articleData.id ? { ...a, ...articleData } : a));
      setArticles(next);
      localStorage.setItem(KEYS.ARTICLES, JSON.stringify(next));
    } else {
      const created = {
        ...articleData,
        id: `art-${Date.now()}`,
        slug:
          articleData.slug ||
          articleData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        published_date: articleData.published_date || new Date().toISOString().split('T')[0],
      };
      if (isSupabaseConfigured && supabase) {
        await supabase.from('articles').insert(created);
      }
      const next = [created, ...articles];
      setArticles(next);
      localStorage.setItem(KEYS.ARTICLES, JSON.stringify(next));
    }
  }

  async function deleteArticle(id) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('articles').delete().eq('id', id);
    }
    const next = articles.filter((a) => a.id !== id);
    setArticles(next);
    localStorage.setItem(KEYS.ARTICLES, JSON.stringify(next));
  }

  // --- Admin CRUD: Testimonials ---
  async function saveTestimonial(item) {
    if (item.id) {
      const next = testimonials.map((t) => (t.id === item.id ? { ...t, ...item } : t));
      setTestimonials(next);
      localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(next));
    } else {
      const created = { ...item, id: `test-${Date.now()}`, is_active: true };
      if (isSupabaseConfigured && supabase) {
        await supabase.from('testimonials').insert(created);
      }
      const next = [created, ...testimonials];
      setTestimonials(next);
      localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(next));
    }
  }

  async function deleteTestimonial(id) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('testimonials').delete().eq('id', id);
    }
    const next = testimonials.filter((t) => t.id !== id);
    setTestimonials(next);
    localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(next));
  }

  async function updateInquiryStatus(id, status) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('contact_inquiries').update({ status }).eq('id', id);
    }
    const next = contactInquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    setContactInquiries(next);
    localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(next));
  }

  return (
    <DataContext.Provider
      value={{
        projects,
        categories,
        articles,
        testimonials,
        faqs,
        newsletterSubscribers,
        contactInquiries,
        dataLoading,
        subscribeNewsletter,
        submitContactInquiry,
        saveProject,
        deleteProject,
        addCategory,
        removeCategory,
        saveArticle,
        deleteArticle,
        saveTestimonial,
        deleteTestimonial,
        updateInquiryStatus,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
