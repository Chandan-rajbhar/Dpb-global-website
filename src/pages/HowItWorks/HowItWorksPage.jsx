import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  CreditCard,
  FileSearch,
  Send,
  UserPlus,
} from 'lucide-react';
import howItWorksHeroBgImg from '../../assets/how-it-works-hero-bg.jpg';
import {
  AnimatedWords,
  FadeInUp,
  MotionCard,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
import NewsletterSection from '../../components/forms/NewsletterSection';
import { useAuth } from '../../context/AuthContext';

const STEPS = [
  {
    step: 'Step 01',
    badge: 'Under 1 Min',
    icon: UserPlus,
    title: 'Register Your Account',
    description:
      'Create your free Project Calls account in seconds using your name, optional company name, and email address.',
  },
  {
    step: 'Step 02',
    badge: 'Free or Premium',
    icon: CreditCard,
    title: 'Select a Subscription Plan',
    description:
      'Start with our free Basic plan for high-level awareness, or upgrade to Premium ($20/month or $199/year) for full tender specifications.',
  },
  {
    step: 'Step 03',
    badge: '15+ Territories',
    icon: FileSearch,
    title: 'Discover Projects',
    description:
      'Search and filter active opportunities by Caribbean country, category (Consulting, Procurement, Services, Works), or remote eligibility.',
  },
  {
    step: 'Step 04',
    badge: 'Saved Pipeline',
    icon: CheckCircle2,
    title: 'Review Project Details',
    description:
      'Bookmark promising calls, inspect the scope of work, verify eligibility criteria, and check submission deadlines.',
  },
  {
    step: 'Step 05',
    badge: 'Compliance Ready',
    icon: Send,
    title: 'Respond to Opportunities',
    description:
      'Use our tender resources and compliance checklists to prepare a strong bid, then submit directly via the official issuing portal.',
  },
  {
    step: 'Step 06',
    badge: 'Mon & Thu Digest',
    icon: Bell,
    title: 'Receive Email Notifications',
    description:
      'Customize your alert preferences in your dashboard to receive curated Monday & Thursday project digests right in your inbox.',
  },
];

export default function HowItWorksPage() {
  const { openAuthModal } = useAuth();

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.img
          src={howItWorksHeroBgImg}
          alt="Caribbean consulting team reviewing project proposals in a modern sunlit studio"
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
            <AnimatedWords words={['How', 'Project', 'Calls', 'Works']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeEditorial }}
            className="text-lg sm:text-xl font-semibold text-white/95"
          >
            Step-by-Step Guide.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: easeEditorial }}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto"
          >
            From registration to submitting winning Caribbean proposals—here is how our platform
            supports your workflow from discovery to submission.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: easeEditorial }}
            className="flex flex-wrap items-center justify-center gap-4 pt-3"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-lg cursor-pointer"
              >
                Create Your Free Account
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                Browse Opportunities
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Six Steps Grid */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <FadeInUp className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#F8E9E9] border border-[#EADBDD] text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
            Your Workflow
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#292526]">
            Six Simple Steps to Win More Projects
          </h2>
          <p className="text-sm sm:text-base text-[#292526]/70">
            A streamlined path from account setup to submitting winning Caribbean bids.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            const stepNum = String(idx + 1).padStart(2, '0');
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -8, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: easeEditorial }}
                className="relative group editorial-card p-8 flex flex-col justify-between gap-6 h-full hover:border-[#B64F76]/50 hover:shadow-xl transition-all overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#F8E9E9]/60 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#B64F76] group-hover:text-white shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-4xl font-bold text-[#EADBDD] group-hover:text-[#B64F76]/30 group-hover:scale-110 group-hover:-translate-y-0.5 transition-all duration-300 select-none leading-none">
                      {stepNum}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#B64F76]">
                        {item.step}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-[11px] font-medium text-[#292526]/70 group-hover:border-[#B64F76]/30 transition-colors">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#292526] group-hover:text-[#B64F76] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#292526]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 pt-2">
                  <div className="h-1 w-12 rounded-full bg-[#EADBDD] group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#B64F76] group-hover:to-[#983B5E] transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        <MotionCard delay={0.1}>
          <div className="rounded-[2rem] bg-[#4A1829] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="space-y-2 text-center lg:text-left">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Ready to Start Your First Step?
              </h3>
              <p className="text-sm text-white/80 max-w-xl">
                Join 1,500+ Caribbean consultants and SMEs discovering curated regional tenders
                every week.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 shrink-0">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <button
                  type="button"
                  onClick={() => openAuthModal('signup')}
                  className="btn-rose-gradient px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg"
                >
                  Create Your Free Account
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/projects"
                  className="inline-block px-8 py-3.5 rounded-full text-sm font-semibold border border-white/30 bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  Browse Opportunities
                </Link>
              </motion.div>
            </div>
          </div>
        </MotionCard>
      </section>

      <NewsletterSection />
    </div>
  );
}
