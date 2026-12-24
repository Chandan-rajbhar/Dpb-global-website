import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe, Mail, MapPin, Send, Share2 } from 'lucide-react';
import contactHeroBgImg from '../../assets/contact-hero-bg.jpg';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  AnimatedWords,
  MotionCard,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
import { useData } from '../../context/DataContext';

export default function ContactPage() {
  const { submitContactInquiry } = useData();
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    control,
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
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.img
          src={contactHeroBgImg}
          alt="Modern Caribbean consulting office terrace at golden hour sunset"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: easeEditorial }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#292526]/65 via-[#292526]/55 to-[#292526]/75"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center text-white space-y-4">
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            <AnimatedWords words={['Contact', 'Project', 'Calls']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeEditorial }}
            className="text-lg sm:text-xl font-semibold text-white/95"
          >
            Get in Touch.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: easeEditorial }}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto"
          >
            Have questions about a subscription, submitting a tender notice, or partnering across
            the Caribbean? Send us a message and our team will respond within one business day.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: easeEditorial }}
            className="flex flex-wrap items-center justify-center gap-4 pt-3"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <a
                href="#contact-form"
                className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-lg"
              >
                Send a Message
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/faq"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                Read FAQs
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div id="contact-form" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Info Panel */}
          <MotionCard className="lg:col-span-5">
            <div className="rounded-[1.75rem] bg-[#4A1829] text-white p-8 sm:p-10 space-y-8 flex flex-col justify-between h-full shadow-md hover:shadow-xl transition-shadow">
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
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B64F76] transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://projectcalls.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Website"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B64F76] transition-colors"
            >
              <Globe className="w-4 h-4" />
            </motion.a>
          </div>
            </div>
          </MotionCard>

          {/* Form */}
          <MotionCard delay={0.1} className="lg:col-span-7">
            <div className="editorial-card p-8 sm:p-10 h-full">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: easeEditorial }}
              className="py-12 text-center space-y-4"
            >
              <CheckCircle2 className="w-12 h-12 text-[#B64F76] mx-auto" />
              <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                Message Received
              </h3>
              <p className="text-sm text-[#292526]/75 max-w-md mx-auto">
                Thank you for reaching out! Our team has logged your inquiry and will reply shortly.
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSubmitted(false)}
                className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Send Another Message
              </motion.button>
            </motion.div>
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
                <Controller
                  name="subject"
                  control={control}
                  rules={{ required: 'Please choose a subject' }}
                  render={({ field }) => (
                    <Select value={field.value || ''} onValueChange={field.onChange}>
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue placeholder="—Please choose an option—" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Comment">Comment</SelectItem>
                        <SelectItem value="Project Opportunity">Project Opportunity</SelectItem>
                        <SelectItem value="Broken link">Broken link</SelectItem>
                        <SelectItem value="Query/Question">Query/Question</SelectItem>
                        <SelectItem value="Request for Information">
                          Request for Information
                        </SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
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

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="btn-rose-gradient px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          )}
            </div>
          </MotionCard>
        </div>
      </div>
    </div>
  );
}
