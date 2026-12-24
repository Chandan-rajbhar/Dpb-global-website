import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import BrandLogo from './BrandLogo';
import { easeEditorial } from '../animations/MotionPrimitives';
import { useAuth } from '../../context/AuthContext';

export default function AuthModal() {
  const { authModalMode, openAuthModal, closeAuthModal, login, signup, sendPasswordReset } =
    useAuth();
  const navigate = useNavigate();

  const [forgotMode, setForgotMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loginForm = useForm();
  const signupForm = useForm();
  const signupPassword = signupForm.watch('password', '');

  if (!authModalMode) return null;

  const isLogin = authModalMode === 'login';

  function switchMode(mode) {
    setForgotMode(false);
    setFeedback({ type: '', message: '' });
    openAuthModal(mode);
  }

  async function onLoginSubmit(data) {
    setFeedback({ type: '', message: '' });
    try {
      const loggedUser = await login({ email: data.email, password: data.password });
      setFeedback({ type: 'success', message: 'Welcome back! Redirecting...' });
      setTimeout(() => {
        closeAuthModal();
        navigate(loggedUser.role === 'admin' ? '/admin' : '/dashboard');
      }, 350);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Login failed.' });
    }
  }

  async function onSignupSubmit(data) {
    setFeedback({ type: '', message: '' });
    try {
      await signup({
        fullName: data.fullName,
        companyName: '',
        email: data.email,
        password: data.password,
      });
      setFeedback({ type: 'success', message: 'Account created! Opening your dashboard...' });
      setTimeout(() => {
        closeAuthModal();
        navigate('/dashboard');
      }, 400);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Unable to create account.' });
    }
  }

  async function handleForgot(e) {
    e.preventDefault();
    setFeedback({ type: '', message: '' });
    try {
      await sendPasswordReset(resetEmail);
      setFeedback({
        type: 'success',
        message: 'If an account exists for this email, reset instructions have been sent.',
      });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Unable to send reset email.' });
    }
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-[#292526]/65 backdrop-blur-sm"
        />

        {/* Centered Outer Card (Taller Editorial Shell) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.3, ease: easeEditorial }}
          className="relative z-10 w-full max-w-5xl md:min-h-[600px] lg:min-h-[640px] rounded-[2.25rem] bg-[#FFF9F5] border border-[#EADBDD] shadow-2xl p-3.5 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 my-auto"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close modal"
            className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/90 border border-[#EADBDD] text-[#292526]/75 hover:text-[#B64F76] hover:border-[#B64F76] transition-colors cursor-pointer shadow-xs"
          >
            <X className="w-4 h-4" />
          </button>

          {/* LEFT SIDE: Clean Form Panel */}
          <div className="md:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between gap-2">
              <BrandLogo size="sm" />
              <div className="inline-flex p-1 rounded-full bg-[#F8E9E9]/80 border border-[#EADBDD]">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`px-4 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isLogin ? 'bg-[#B64F76] text-white' : 'text-[#292526]/75 hover:text-[#B64F76]'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`px-4 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    !isLogin ? 'bg-[#B64F76] text-white' : 'text-[#292526]/75 hover:text-[#B64F76]'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            <div className="space-y-1 text-center md:text-left">
              <h2 className="font-serif text-3xl font-semibold text-[#292526]">
                {forgotMode
                  ? 'Reset Password'
                  : isLogin
                  ? 'Hello Again!'
                  : 'Create Account'}
              </h2>
              <p className="text-xs sm:text-sm text-[#292526]/65">
                {forgotMode
                  ? 'Enter your email and we will send reset instructions.'
                  : isLogin
                  ? 'Welcome back to Project Calls — your Caribbean opportunity hub.'
                  : 'Start with our free Basic plan — no credit card required.'}
              </p>
            </div>

            {feedback.message && (
              <div
                className={`rounded-2xl p-3 text-xs flex items-center gap-2 ${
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
              <form onSubmit={handleForgot} className="space-y-4">
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-rose-gradient w-full py-3.5 rounded-2xl text-sm font-semibold cursor-pointer shadow-md"
                >
                  Send Reset Instructions
                </button>
                <button
                  type="button"
                  onClick={() => setForgotMode(false)}
                  className="w-full text-center text-xs font-semibold text-[#B64F76] hover:underline cursor-pointer"
                >
                  Back to Login
                </button>
              </form>
            ) : isLogin ? (
              <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-3.5">
                <div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      {...loginForm.register('email', { required: 'Email is required' })}
                      placeholder="Email"
                      className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                    />
                  </div>
                  {loginForm.formState.errors.email && (
                    <p className="text-xs text-rose-600 mt-1">
                      {loginForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...loginForm.register('password', { required: 'Password is required' })}
                      placeholder="Password"
                      className="w-full pl-11 pr-11 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#292526]/55 hover:text-[#B64F76] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-xs text-rose-600 mt-1">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs px-1">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-[#292526]/75">
                    <input type="checkbox" className="accent-[#B64F76] rounded" />
                    Remember Me
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotMode(true)}
                    className="font-medium text-[#292526]/70 hover:text-[#B64F76] cursor-pointer"
                  >
                    Recovery Password
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loginForm.formState.isSubmitting}
                  className="btn-rose-gradient w-full py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  {loginForm.formState.isSubmitting ? 'Signing In...' : 'Sign In'}
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Quick Demo Actions (User & Admin) */}
                <div className="pt-2">
                  <div className="relative flex items-center justify-center mb-3">
                    <span className="border-t border-[#EADBDD] w-full" />
                    <span className="bg-[#FFF9F5] px-3 text-[11px] text-[#292526]/55 whitespace-nowrap">
                      Quick Demo Login
                    </span>
                    <span className="border-t border-[#EADBDD] w-full" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        loginForm.setValue('email', 'consultant@projectcalls.com');
                        loginForm.setValue('password', 'Password123!');
                        onLoginSubmit({
                          email: 'consultant@projectcalls.com',
                          password: 'Password123!',
                        });
                      }}
                      className="w-full py-2.5 px-4 rounded-2xl bg-white border border-[#EADBDD] text-xs font-semibold text-[#B64F76] hover:border-[#B64F76] hover:bg-[#F8E9E9]/50 transition-colors cursor-pointer"
                    >
                      Quick Login as User
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        loginForm.setValue('email', 'admin@projectcalls.com');
                        loginForm.setValue('password', 'AdminPassword123!');
                        onLoginSubmit({
                          email: 'admin@projectcalls.com',
                          password: 'AdminPassword123!',
                        });
                      }}
                      className="w-full py-2.5 px-4 rounded-2xl bg-[#4A1829] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      Quick Login as Admin
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
                <div className="relative">
                  <User className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    {...signupForm.register('fullName', { required: 'Full name is required' })}
                    placeholder="Full Name"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                </div>

                <div className="relative">
                  <Mail className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    {...signupForm.register('email', { required: 'Email is required' })}
                    placeholder="Email Address"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...signupForm.register('password', {
                        required: 'Password is required',
                        minLength: { value: 8, message: 'Min 8 chars' },
                      })}
                      placeholder="Password (min 8 characters)"
                      className="w-full pl-11 pr-11 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#292526]/55 hover:text-[#B64F76] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...signupForm.register('confirmPassword', {
                        required: 'Confirm password',
                        validate: (v) => v === signupPassword || 'Passwords must match',
                      })}
                      placeholder="Confirm Password"
                      className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-[#292526]/75 cursor-pointer px-1">
                  <input
                    type="checkbox"
                    {...signupForm.register('terms', { required: 'Accept terms to continue' })}
                    className="accent-[#B64F76] rounded"
                  />
                  <span>
                    I agree to the{' '}
                    <Link
                      to="/faq"
                      onClick={closeAuthModal}
                      className="text-[#B64F76] underline"
                    >
                      Terms &amp; Policies
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={signupForm.formState.isSubmitting}
                  className="btn-rose-gradient w-full py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  {signupForm.formState.isSubmitting ? 'Creating Account...' : 'Create Account'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <p className="text-center text-xs text-[#292526]/70 pt-1">
              {isLogin ? (
                <>
                  New to Project Calls?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-semibold text-[#B64F76] hover:underline cursor-pointer"
                  >
                    Create Free Account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-[#B64F76] hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </>
              )}
            </p>
          </div>

          {/* RIGHT SIDE: Rounded Full-Height Image Card (keeping existing Project Calls image & content) */}
          <div className="hidden md:block md:col-span-6 relative rounded-[1.75rem] overflow-hidden min-h-[560px] border border-[#EADBDD]">
            <img
              src={isLogin ? heroWorkspaceImg : editorialConsultingImg}
              alt="Project Calls Caribbean Workspace"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#292526]/80 via-[#4A1829]/25 to-transparent" />

            <div className="absolute bottom-7 left-7 right-7 text-white space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[11px] font-semibold uppercase tracking-wider text-[#F8E9E9]">
                <Sparkles className="w-3 h-3" />
                1,500+ Caribbean Professionals
              </span>
              <p className="font-serif text-2xl font-semibold leading-snug">
                {isLogin
                  ? 'Finally, all Caribbean project opportunities in one place.'
                  : 'Discover consulting, procurement & tender leads effortlessly.'}
              </p>
              <p className="text-xs text-white/80">
                Curated updates dispatched every Monday &amp; Thursday.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
