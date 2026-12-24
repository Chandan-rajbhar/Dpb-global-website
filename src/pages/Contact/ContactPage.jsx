import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Globe, Mail, MapPin, Send, Share2 } from 'lucide-react';
import { FadeInUp } from '../../components/animations/MotionPrimitives';
import { useData } from '../../context/DataContext';

export default function ContactPage() {
  const { submitContactInquiry } = useData();
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    setErrorMsg('');
    try {
      await submitContactInquiry(data);
      setSubmitted(true);
      reset();
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send message. Please try again.');
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <FadeInUp className="rounded-[2.25rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-12 text-center space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
          Get in Touch
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292526]">
          Contact Project Calls
        </h1>
        <p className="text-sm sm:text-base text-[#292526]/75 max-w-xl mx-auto">
          Have questions about a subscription, submitting a tender notice, or partnering across the
          Caribbean? Send us a message.
        </p>
      </FadeInUp>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info Panel */}
        <div className="lg:col-span-5 rounded-[1.75rem] bg-[#4A1829] text-white p-8 sm:p-10 space-y-8 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8E9E9]">
              Direct Support
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              We aim to respond to all member and partner inquiries within one business day.
            </p>
          </div>

          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#F8E9E9] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-white/75">support@projectcalls.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#F8E9E9] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Region</p>
                <p className="text-white/75">Caribbean-wide Coverage (CARICOM & OECS)</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-white/15">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B64F76] transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </a>
            <a
              href="https://projectcalls.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B64F76] transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 editorial-card p-8 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#B64F76] mx-auto" />
              <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                Message Received
              </h3>
              <p className="text-sm text-[#292526]/75 max-w-md mx-auto">
                Thank you for reaching out! Our team has logged your inquiry and will reply shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                    Full Name
                  </label>
                  <input
                    type="text"
                    {...register('fullName', { required: 'Full name is required' })}
                    placeholder="e.g. Maya Baptiste"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-600">{errors.fullName.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email' },
                    })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                  />
                  {errors.email && <p className="text-xs text-rose-600">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                  Subject
                </label>
                <select
                  {...register('subject', { required: 'Please choose a subject' })}
                  defaultValue=""
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                >
                  <option value="" disabled>
                    —Please choose an option—
                  </option>
                  <option value="Comment">Comment</option>
                  <option value="Project Opportunity">Project Opportunity</option>
                  <option value="Broken link">Broken link</option>
                  <option value="Query/Question">Query/Question</option>
                  <option value="Request for Information">Request for Information</option>
                  <option value="Other">Other</option>
                </select>
                {errors.subject && (
                  <p className="text-xs text-rose-600">{errors.subject.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#292526]/75">
                  Message
                </label>
                <textarea
                  rows={5}
                  {...register('message', {
                    required: 'Message is required',
                    minLength: { value: 10, message: 'Please provide at least 10 characters' },
                  })}
                  placeholder="Write your inquiry..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
                />
                {errors.message && (
                  <p className="text-xs text-rose-600">{errors.message.message}</p>
                )}
              </div>

              {errorMsg && <p className="text-sm text-rose-600">{errorMsg}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-rose-gradient px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
