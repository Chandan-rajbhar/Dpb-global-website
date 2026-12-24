import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  BookOpenCheck,
  Clock,
  Globe2,
  Layers,
  SearchCheck,
} from 'lucide-react';
import whyHeroBgImg from '../../assets/why-hero-bg.jpg';
import {
  AnimatedWords,
  FadeInUp,
  MotionCard,
  StaggerContainer,
  StaggerItem,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
import NewsletterSection from '../../components/forms/NewsletterSection';
import { useAuth } from '../../context/AuthContext';

const BENEFITS = [
  {
    icon: Layers,
    title: 'Centralized Project Opportunities',
    description:
      'Access public-sector, regional agency, and multilateral donor calls from across the Caribbean in one organized, searchable database.',
  },
  {
    icon: Clock,
    title: 'Save Hours Every Week',
    description:
      'Eliminate repetitive manual checks across dozens of government procurement portals, newspapers, and institutional sites.',
  },
  {
    icon: SearchCheck,
    title: 'Discover Consulting Opportunities',
    description:
      'Spot advisory, technical assistance, M&E, engineering, and digital transformation contracts matched to your expertise.',
  },
  {
    icon: BellRing,
    title: 'Receive Timely Email Updates',
    description:
      'Get curated opportunity alerts delivered directly to your inbox every Monday and Thursday so you never miss a deadline.',
  },
  {
    icon: BookOpenCheck,
    title: 'Access Tender Submission Resources',
    description:
      'Leverage practical compliance checklists, proposal structure guides, and bidding tips crafted for regional procurement.',
  },
  {
    icon: Globe2,
    title: 'Improve Regional Participation',
    description:
      'Empowering local Caribbean professionals and SMEs to compete effectively for high-value regional contracts.',
  },
];

export default function WhyProjectCallsPage() {
  const { openAuthModal } = useAuth();

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.img
          src={whyHeroBgImg}
          alt="Modern Caribbean glass-and-timber office pavilion at golden hour"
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
            <AnimatedWords words={['Why', 'Project', 'Calls?']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeEditorial }}
            className="text-lg sm:text-xl font-semibold text-white/95"
          >
            The Project Calls Advantage.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: easeEditorial }}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto"
          >
            Why 1,500+ Caribbean professionals rely on Project Calls—designed as a growth engine
            for independent consultants, service providers, and contracting firms across the
            region.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: easeEditorial }}
            className="flex flex-wrap items-center justify-center gap-4 pt-3"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/projects"
                className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-lg"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                View Membership Plans
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
            Core Benefits
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
            Built to Help You Win More Regional Contracts
          </h2>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: easeEditorial }}
                  className="group editorial-card p-8 space-y-4 h-full hover:border-[#B64F76]/45 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-[#292526]">{item.title}</h2>
                  <p className="text-sm text-[#292526]/75 leading-relaxed">{item.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionCard>
          <div className="rounded-[2rem] bg-[#4A1829] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Ready to Streamline Your Opportunity Pipeline?
              </h2>
              <p className="text-sm text-white/80">
                Start free today or unlock full tender specifications with Premium.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/projects"
                  className="inline-block px-6 py-3 rounded-full bg-[#F8E9E9] text-[#292526] text-sm font-semibold hover:bg-white transition-colors"
                >
                  Explore Projects
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <button
                  type="button"
                  onClick={() => openAuthModal('signup')}
                  className="btn-rose-gradient px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </div>
        </MotionCard>
      </section>

      <NewsletterSection />
    </div>
  );
}
