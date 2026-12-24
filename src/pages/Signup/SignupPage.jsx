import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Eye, EyeOff, Lock, Mail, Sparkles, User } from 'lucide-react';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import BrandLogo from '../../components/common/BrandLogo';
import { easeEditorial } from '../../components/animations/MotionPrimitives';
import { useAuth } from '../../context/AuthContext';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const passwordVal = watch('password', '');

  async function onSubmit(data) {
    setFeedback({ type: '', message: '' });
    try {
      await signup({
        fullName: data.fullName,
        companyName: data.companyName,
        email: data.email,
        password: data.password,
      });
      setFeedback({ type: 'success', message: 'Account created! Taking you to your dashboard...' });
      setTimeout(() => navigate('/dashboard'), 500);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Unable to create account.' });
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
              src={editorialConsultingImg}
              alt="Consulting team reviewing proposals"
              className="w-full h-[400px] xl:h-[470px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#292526]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 text-white">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#F8E9E9]" />
                Free Basic Plan Available
              </span>
              <span className="text-xs font-medium text-white/90">No Card Required</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-[#292526]">
              Start Discovering Caribbean Opportunities Free
            </h2>
            <p className="text-sm text-[#292526]/75 leading-relaxed max-w-lg">
              Create your Basic account in seconds, receive curated email alerts, and upgrade to
              Premium whenever you are ready to bid.
            </p>
          </div>
        </motion.div>

        <p className="text-xs text-[#292526]/60">
          Join 1,500+ independent consultants &amp; regional businesses.
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: easeEditorial }}
          className="w-full max-w-md editorial-card p-8 sm:p-10 space-y-6"
        >
          <div className="lg:hidden">
            <BrandLogo />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
              Create Your Account
            </h1>
            <p className="text-sm text-[#292526]/70">
              Start with our free Basic plan—no credit card required.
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

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  {...register('fullName', { required: 'Full name is required' })}
                  placeholder="Maya Baptiste"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                />
              </div>
              {errors.fullName && (
                <p className="text-xs text-rose-600">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                Business / Company Name <span className="text-[#292526]/45">(Optional)</span>
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  {...register('companyName')}
                  placeholder="Baptiste Advisory Group"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email' },
                  })}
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
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 8, message: 'Minimum 8 characters' },
                  })}
                  placeholder="Minimum 8 characters"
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

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (val) => val === passwordVal || 'Passwords do not match',
                  })}
                  placeholder="Re-enter password"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-rose-600">{errors.confirmPassword.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <label className="inline-flex items-start gap-2.5 text-xs text-[#292526]/80 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('terms', { required: 'You must agree to the terms' })}
                  className="mt-0.5 accent-[#B64F76] rounded"
                />
                <span>
                  I agree to the Project Calls{' '}
                  <Link to="/faq" className="text-[#B64F76] underline">
                    Terms & Conditions
                  </Link>{' '}
                  and Privacy Policy.
                </span>
              </label>
              {errors.terms && <p className="text-xs text-rose-600">{errors.terms.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-rose-gradient w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-[#292526]/75">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#B64F76] hover:underline">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
