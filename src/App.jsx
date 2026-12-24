import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import { AdminRoute, ProtectedRoute } from './routes/ProtectedRoute';

import HomePage from './pages/Home/HomePage';
import AboutPage from './pages/About/AboutPage';
import WhyProjectCallsPage from './pages/WhyProjectCalls/WhyProjectCallsPage';
import HowItWorksPage from './pages/HowItWorks/HowItWorksPage';
import ProjectsPage from './pages/Projects/ProjectsPage';
import ProjectDetailsPage from './pages/ProjectDetails/ProjectDetailsPage';
import ArticlesPage from './pages/Articles/ArticlesPage';
import ArticleDetailsPage from './pages/Articles/ArticleDetailsPage';
import PricingPage from './pages/Pricing/PricingPage';
import FAQPage from './pages/FAQ/FAQPage';
import ContactPage from './pages/Contact/ContactPage';
import LoginPage from './pages/Login/LoginPage';
import SignupPage from './pages/Signup/SignupPage';
import AdminDashboardPage from './pages/Admin/AdminDashboardPage';
import {
  DashboardBrowseProjects,
  DashboardNewsletterPrefs,
  DashboardNotifications,
  DashboardOverview,
  DashboardProfile,
  DashboardResources,
  DashboardSavedProjects,
  DashboardSubscription,
} from './pages/Dashboard/DashboardPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <ScrollToTop />
          <Routes>
            {/* Public Website */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/why-project-calls" element={<WhyProjectCallsPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailsPage />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/articles/:slug" element={<ArticleDetailsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Auth Pages */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected User Dashboard */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardOverview />} />
                <Route path="projects" element={<DashboardBrowseProjects />} />
                <Route path="saved" element={<DashboardSavedProjects />} />
                <Route path="subscription" element={<DashboardSubscription />} />
                <Route path="notifications" element={<DashboardNotifications />} />
                <Route path="resources" element={<DashboardResources />} />
                <Route path="newsletter" element={<DashboardNewsletterPrefs />} />
                <Route path="profile" element={<DashboardProfile />} />
              </Route>
            </Route>

            {/* Role-Protected Admin Dashboard */}
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
