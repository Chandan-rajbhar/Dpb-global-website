import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import BrandLogo from '../../components/common/BrandLogo';
import { easeEditorial } from '../../components/animations/MotionPrimitives';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const { login, sendPasswordReset } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    setFeedback({ type: '', message: '' });
    try {
      const loggedUser = await login({ email: data.email, password: data.password });
      setFeedback({ type: 'success', message: 'Welcome back! Redirecting...' });
      setTimeout(() => {
        navigate(loggedUser.role === 'admin' ? '/admin' : '/dashboard');
      }, 400);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Login failed.' });
    }
  }

  async function handleForgot(e) {
    e.preventDefault();
    setFeedback({ type: '', message: '' });
    try {
      await sendPasswordReset(resetEmail);
      setFeedback({
        type: 'success',
        message: 'If an account exists for this email, password reset instructions have been sent.',
      });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Unable to send reset email.' });
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F5] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Promotional Panel */}
      <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-[#F8E9E9] via-[#FFF9F5] to-[#F8E9E9]/80 border-r border-[#EADBDD] p-10 xl:p-14 flex-col justify-between">
        <BrandLogo />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: easeEditorial }}
          className="space-y-6 my-auto py-6"
        >
          <div className="relative rounded-[2.25rem] overflow-hidden border border-[#EADBDD] shadow-2xl">
            <img
              src={heroWorkspaceImg}
              alt="Caribbean professional workspace"
              className="w-full h-[400px] xl:h-[470px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#292526]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 text-white">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#F8E9E9]" />
                1,500+ Caribbean Professionals
              </span>
              <span className="text-xs font-medium text-white/90">Mon &amp; Thu Alerts</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-[#292526]">
              Welcome Back to Your Opportunity Hub
            </h2>
            <p className="text-sm text-[#292526]/75 leading-relaxed max-w-lg">
              Access bookmarked tenders, manage your Monday &amp; Thursday alerts, and review full
              project specifications.
            </p>
          </div>
        </motion.div>

        <p className="text-xs text-[#292526]/60">
          Trusted by 1,500+ Caribbean consultants and firms.
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: easeEditorial }}
          className="w-full max-w-md editorial-card p-8 sm:p-10 space-y-7"
        >
          <div className="lg:hidden">
            <BrandLogo />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
              {forgotMode ? 'Reset Your Password' : 'Sign In to Project Calls'}
            </h1>
            <p className="text-sm text-[#292526]/70">
              {forgotMode
                ? 'Enter your email address and we will send reset instructions.'
                : 'Enter your credentials to access your dashboard.'}
            </p>
          </div>

          {feedback.message && (
            <div
              className={`rounded-2xl p-4 text-sm flex items-center gap-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border border-rose-200 text-rose-800'
              }`}
            >
              {feedback.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              <span>{feedback.message}</span>
            </div>
          )}

          {forgotMode ? (
            <form onSubmit={handleForgot} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="btn-rose-gradient w-full py-3.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Send Reset Instructions
              </button>
              <button
                type="button"
                onClick={() => setForgotMode(false)}
                className="w-full text-center text-sm font-semibold text-[#B64F76] hover:underline cursor-pointer"
              >
                Back to Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    {...register('email', { required: 'Email is required' })}
                    placeholder="you@company.com"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                </div>
                {errors.email && <p className="text-xs text-rose-600">{errors.email.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password', { required: 'Password is required' })}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#292526]/55 hover:text-[#B64F76] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-rose-600">{errors.password.message}</p>
                )}
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer text-[#292526]/80">
                  <input
                    type="checkbox"
                    {...register('rememberMe')}
                    className="accent-[#B64F76] rounded"
                  />
                  Remember Me
                </label>
                <button
                  type="button"
                  onClick={() => setForgotMode(true)}
                  className="font-semibold text-[#B64F76] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-rose-gradient w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? 'Signing In...' : 'Login'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Demo Helper Box with Quick User Action */}
          <div className="rounded-2xl bg-[#F8E9E9]/60 border border-[#EADBDD] p-4 text-xs text-[#292526]/75 space-y-3">
            <div className="space-y-1">
              <p className="font-semibold text-[#292526]">Demo Account:</p>
              <p>User: consultant@projectcalls.com / Password123!</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setValue('email', 'consultant@projectcalls.com');
                setValue('password', 'Password123!');
                onSubmit({
                  email: 'consultant@projectcalls.com',
                  password: 'Password123!',
                });
              }}
              className="px-5 py-2 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold text-[#B64F76] hover:bg-[#B64F76] hover:text-white transition-colors cursor-pointer"
            >
              Quick Login as User
            </button>
          </div>

          <p className="text-center text-sm text-[#292526]/75">
            New to Project Calls?{' '}
            <Link to="/signup" className="font-semibold text-[#B64F76] hover:underline">
              Create Account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
