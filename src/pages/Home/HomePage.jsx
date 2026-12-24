import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Globe2,
  Quote,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import heroCaribbeanImg from '../../assets/hero-caribbean.jpg';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import ProjectCard from '../../components/cards/ProjectCard';
import NewsletterSection from '../../components/forms/NewsletterSection';
import {
  AnimatedWords,
  FadeInUp,
  ParallaxFrame,
  SoftFloat,
  StaggerContainer,
  StaggerItem,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

const WHY_CARDS = [
  {
    icon: Clock,
    title: 'Save Time Searching',
    description:
      'Stop checking dozens of government and institutional portals manually. We centralize Caribbean calls in one clean hub.',
  },
  {
    icon: Compass,
    title: 'Discover More Opportunities',
    description:
      'Uncover consulting, procurement, services, and works tenders across 15+ Caribbean territories and regional agencies.',
  },
  {
    icon: TrendingUp,
    title: 'Increase Your Success Rate',
    description:
      'Receive timely Monday & Thursday alerts plus tender submission guides so you can prepare stronger proposals earlier.',
  },
  {
    icon: Globe2,
    title: 'Grow Regional Participation',
    description:
      'Built to empower independent Caribbean consultants and SMEs to compete confidently for high-value regional contracts.',
  },
];

const HOW_STEPS = [
  {
    num: '01',
    title: 'Create Your Account',
    description: 'Sign up free in under a minute and choose Basic or Premium access.',
  },
  {
    num: '02',
    title: 'Explore Opportunities',
    description: 'Filter live Caribbean tenders by country, category, keyword, or remote availability.',
  },
  {
    num: '03',
    title: 'Review Project Details',
    description: 'Inspect scope of work, eligibility criteria, deadlines, and submission instructions.',
  },
  {
    num: '04',
    title: 'Respond to Suitable Opportunities',
    description: 'Bookmark leads, prepare with our tender resources, and submit via the official source.',
  },
];

const TRUST_PARTNERS = [
  'CDB Tenders',
  'CARICOM Secretariat',
  'OECS Commission',
  'UNDP Caribbean',
  'National Ministries',
  'Regional Development Agencies',
];

export default function HomePage() {
  const { projects, testimonials } = useData();
  const { openAuthModal } = useAuth();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const recentProjects = projects.filter((p) => p.status !== 'draft').slice(0, 6);
  const activeTestimonials = testimonials.filter((t) => t.is_active !== false);

  useEffect(() => {
    if (isPaused || activeTestimonials.length <= 1) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % activeTestimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, activeTestimonials.length]);

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION (Split Editorial Layout: Content Left, Full Image Right) */}
      <section className="relative bg-gradient-to-br from-[#F8E9E9]/90 via-[#FFF9F5] to-[#F8E9E9]/45 pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: easeEditorial }}
              className="lg:col-span-5 space-y-6"
            >
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: easeEditorial }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold uppercase tracking-widest text-[#B64F76] shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Caribbean Project & Tender Hub
              </motion.span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#292526] leading-[1.12] tracking-tight">
                <AnimatedWords
                  words={['Discover', 'Your', 'Next', 'Caribbean', 'Project', 'Opportunity.']}
                  accentWords={['Caribbean', 'Project']}
                />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25, ease: easeEditorial }}
                className="text-base sm:text-lg text-[#292526]/75 leading-relaxed max-w-xl"
              >
                Welcome to Project Calls — the one stop for Caribbean opportunities. Stop wasting
                valuable time endlessly searching across countless sources. Get curated consulting,
                procurement, and tender leads delivered every Monday &amp; Thursday.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.35, ease: easeEditorial }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/projects"
                    className="btn-rose-gradient px-7 py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md w-full sm:w-auto"
                  >
                    Explore Projects
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <button
                    type="button"
                    onClick={() => openAuthModal('signup')}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold border border-[#EADBDD] bg-white text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors text-center shadow-xs cursor-pointer"
                  >
                    Get Started for Free
                  </button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.45 }}
                className="pt-2 flex flex-wrap items-center gap-6 text-sm text-[#292526]/75"
              >
                <span className="inline-flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#B64F76]" />
                  <strong className="text-[#292526]">1,500+</strong> Caribbean Professionals
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                  Monday &amp; Thursday Alerts
                </span>
              </motion.div>
            </motion.div>

            {/* Right Full Image Showcase */}
            <motion.div
              initial={{ opacity: 0, x: 36, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: easeEditorial }}
              className="lg:col-span-7 relative w-full"
            >
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#B64F76]/15 via-[#F8E9E9] to-[#FFF9F5] blur-2xl opacity-80 -z-10" />

              <ParallaxFrame>
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                  <img
                    src={heroCaribbeanImg}
                    alt="Project Calls Caribbean consulting and tender opportunities"
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </ParallaxFrame>

              <SoftFloat className="hidden sm:block absolute -bottom-5 left-6 z-10">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#292526] text-white text-xs font-semibold hover:bg-[#B64F76] transition-colors shadow-xl"
                >
                  <span className="w-2 h-2 rounded-full bg-[#F8E9E9] animate-pulse" />
                  {projects.length}+ Live Caribbean Calls
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </SoftFloat>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <FadeInUp>
          <div className="rounded-[2rem] bg-gradient-to-r from-white via-[#FFF9F5] to-[#F8E9E9]/55 border border-[#EADBDD] p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2.5 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8E9E9] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B64F76]">
                <Award className="w-3.5 h-3.5" />
                Trusted Across the Region
              </span>
              <h2 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#292526] leading-snug">
                Trusted by over <span className="text-[#B64F76] italic">1,500+</span>{' '}
                professionals in the Caribbean
              </h2>
              <p className="text-xs sm:text-sm text-[#292526]/70">
                Aggregating verified calls from leading regional banks, secretariats, and national
                ministries.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TRUST_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white border border-[#EADBDD] text-xs font-semibold text-[#292526]/85 shadow-2xs hover:border-[#B64F76]/50 hover:text-[#B64F76] hover:-translate-y-0.5 transition-all text-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B64F76] shrink-0" />
                  <span className="truncate">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeInUp>
      </section>

      {/* WHY CHOOSE PROJECT CALLS */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <FadeInUp className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
            Why Choose Project Calls
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
            Built for Independent Consultants & Growing Teams
          </h2>
          <p className="text-sm sm:text-base text-[#292526]/70">
            Spend less time hunting across scattered procurement portals and more time crafting
            winning proposals.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="editorial-card p-6 h-full flex flex-col gap-4 hover:border-[#B64F76]/40 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#292526]">{card.title}</h3>
                  <p className="text-sm text-[#292526]/70 leading-relaxed">{card.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* RECENT PROJECTS */}
      <section className="bg-[#F8E9E9]/55 border-y border-[#EADBDD] py-16">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
                Latest Listings
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
                Recent Caribbean Project Calls
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#EADBDD] text-sm font-semibold text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors self-start sm:self-auto"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeInUp className="lg:col-span-5 space-y-6">
            <div className="rounded-[2rem] overflow-hidden border border-[#EADBDD] shadow-md">
              <img
                src={editorialConsultingImg}
                alt="Professionals reviewing project proposals"
                className="w-full h-[380px] object-cover"
              />
            </div>
          </FadeInUp>

          <div className="lg:col-span-7 space-y-8">
            <FadeInUp className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
                Simple Workflow
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
                How Project Calls Works
              </h2>
            </FadeInUp>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {HOW_STEPS.map((step) => (
                <StaggerItem key={step.num}>
                  <div className="editorial-card p-6 space-y-2.5 h-full">
                    <span className="font-serif text-3xl font-semibold text-[#B64F76]/75">
                      {step.num}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#292526]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#292526]/70 leading-relaxed">{step.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B64F76] hover:underline"
              >
                Explore the full step-by-step guide
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (Editorial Deep Burgundy Contrast Block) */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <FadeInUp>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="rounded-[2.25rem] bg-[#4A1829] text-white p-8 sm:p-12 lg:p-16 shadow-xl relative overflow-hidden"
          >
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8E9E9]">
                <Award className="w-3.5 h-3.5" />
                Community Voices
              </span>

              <div className="min-h-[160px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {activeTestimonials[activeTestimonial] && (
                    <motion.div
                      key={activeTestimonials[activeTestimonial].id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35 }}
                      className="space-y-6"
                    >
                      <Quote className="w-9 h-9 text-[#F8E9E9]/40 mx-auto" />
                      <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl leading-relaxed text-[#FFF9F5]">
                        “{activeTestimonials[activeTestimonial].quote}”
                      </blockquote>
                      <div>
                        <p className="font-semibold text-base text-[#F8E9E9]">
                          {activeTestimonials[activeTestimonial].author_name}
                        </p>
                        <p className="text-xs uppercase tracking-widest text-white/70 mt-0.5">
                          {activeTestimonials[activeTestimonial].designation}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                {activeTestimonials.map((t, idx) => {
                  const isActive = idx === activeTestimonial;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      aria-label={`View testimonial from ${t.author_name}`}
                      className={`relative h-2.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                        isActive ? 'w-16 bg-white/25' : 'w-2.5 bg-white/30 hover:bg-white/50'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          key={`progress-${activeTestimonial}-${isPaused}`}
                          initial={{ width: '0%' }}
                          animate={{ width: isPaused ? '0%' : '100%' }}
                          transition={{ duration: isPaused ? 0 : 5, ease: 'linear' }}
                          className="absolute inset-y-0 left-0 rounded-full bg-[#F8E9E9]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeInUp>
      </section>

      {/* PRICING PREVIEW */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <FadeInUp className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
            Simple Pricing
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
            Choose the Plan That Fits Your Pipeline
          </h2>
          <p className="text-sm sm:text-base text-[#292526]/70">
            Start free with Basic awareness, or unlock full tender specifications with Premium.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic */}
          <FadeInUp>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="editorial-card p-8 flex flex-col justify-between h-full space-y-6"
            >
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold uppercase tracking-wider">
                  Basic
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-4xl font-bold text-[#292526]">Free</span>
                  <span className="text-sm text-[#292526]/60">/ forever</span>
                </div>
                <p className="text-sm text-[#292526]/70">
                  Ideal for tracking high-level regional opportunities and receiving weekly updates.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-[#292526]/85">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Limited project details
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Email notifications
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Tender submission resources
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Weekly newsletter
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                className="w-full text-center py-3 rounded-full border border-[#EADBDD] bg-[#FFF9F5] text-sm font-semibold text-[#292526] hover:border-[#B64F76] hover:text-[#B64F76] transition-colors cursor-pointer"
              >
                Get Started Free
              </button>
            </motion.div>
          </FadeInUp>

          {/* Premium */}
          <FadeInUp delay={0.1}>
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="rounded-[1.5rem] bg-[#F8E9E9] border-2 border-[#B64F76] p-8 flex flex-col justify-between h-full space-y-6 shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#B64F76] text-white text-xs font-semibold uppercase tracking-wider">
                    Premium
                  </span>
                  <span className="text-xs font-semibold text-[#B64F76]">Save ~25% Yearly</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-bold text-[#292526]">$20</span>
                  <span className="text-sm text-[#292526]/70">/ month or $199 / year</span>
                </div>
                <p className="text-sm text-[#292526]/75">
                  Full unrestricted access for active consultants, contractors, and bidding firms.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-[#292526]/90">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Full access to all project listings & specs
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Direct source & submission links
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Email notifications & tender resources
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                    Weekly newsletter & priority alerts
                  </li>
                </ul>
              </div>
              <Link
                to="/pricing"
                className="btn-rose-gradient w-full text-center py-3 rounded-full text-sm font-semibold"
              >
                Explore Premium Plans
              </Link>
            </motion.div>
          </FadeInUp>
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <NewsletterSection />
    </div>
  );
}
