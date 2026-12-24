import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Globe2, HeartHandshake, Target, Users } from 'lucide-react';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import {
  AnimatedWords,
  FadeInUp,
  MotionCard,
  ParallaxFrame,
  StaggerContainer,
  StaggerItem,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
import NewsletterSection from '../../components/forms/NewsletterSection';

const WHO_WE_SERVE = [
  {
    icon: Users,
    title: 'Independent Consultants',
    description:
      'Solo specialists in economics, climate, education, IT, and governance seeking steady regional engagements.',
  },
  {
    icon: Globe2,
    title: 'Boutique Firms & SMEs',
    description:
      'Growing Caribbean agencies and service providers looking to compete alongside larger international firms.',
  },
  {
    icon: HeartHandshake,
    title: 'Contractors & Suppliers',
    description:
      'Civil works, logistics, and equipment vendors tracking verified public-sector procurement notices.',
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.img
          src={editorialConsultingImg}
          alt="Caribbean professionals collaborating on project proposals"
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
            <AnimatedWords words={['About', 'Project', 'Calls']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeEditorial }}
            className="text-lg sm:text-xl font-semibold text-white/95"
          >
            Elevating Caribbean Talent.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: easeEditorial }}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto"
          >
            Project Calls provides a comprehensive listing of short-term project opportunities in
            the Caribbean. Currently, email notifications with the latest Caribbean tenders and
            project opportunities are dispatched every Monday and Thursday.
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
                Browse Live Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/why-project-calls"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                Why Choose Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <MotionCard className="h-full">
            <div className="group editorial-card p-8 sm:p-10 space-y-4 h-full hover:border-[#B64F76]/45 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                Our Mission
              </h2>
              <p className="text-[#292526]/75 leading-relaxed">
                Reducing the time spent searching for requests for expression of interest, requests
                for proposals, and invitations to bid while increasing awareness of project
                opportunities across the Caribbean.
              </p>
            </div>
          </MotionCard>

          <MotionCard delay={0.1} className="h-full">
            <div className="group rounded-[1.5rem] bg-[#4A1829] text-white p-8 sm:p-10 space-y-4 h-full shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F8E9E9] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Our Vision
              </h2>
              <p className="text-white/80 leading-relaxed">
                Fostering greater participation of Caribbean Consultants, Contractors and Service
                Providers in regional projects—and providing insights and strategies they can
                leverage to produce more winning bids and secure more projects.
              </p>
            </div>
          </MotionCard>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
            Who We Serve
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
            Supporting 1,500+ Regional Professionals
          </h2>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHO_WE_SERVE.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: easeEditorial }}
                  className="group editorial-card p-7 space-y-4 h-full hover:border-[#B64F76]/45 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#292526]">{item.title}</h3>
                  <p className="text-sm text-[#292526]/75 leading-relaxed">{item.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Editorial Feature */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="editorial-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 h-full overflow-hidden">
            <ParallaxFrame className="h-full">
              <img
                src={heroWorkspaceImg}
                alt="Modern Caribbean consulting desk"
                className="w-full h-72 lg:h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </ParallaxFrame>
          </div>
          <FadeInUp delay={0.12} className="lg:col-span-7 p-8 sm:p-12 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
              Regional Impact
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#292526]">
              How We Support Caribbean Businesses
            </h2>
            <p className="text-[#292526]/75 leading-relaxed">
              Beyond listing opportunities, Project Calls equips members with tender compliance
              checklists, proposal strategy articles, and twice-weekly email digests so independent
              teams can respond faster and with greater confidence.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/why-project-calls"
                  className="btn-rose-gradient inline-block px-6 py-3 rounded-full text-sm font-semibold"
                >
                  Why Choose Us
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/pricing"
                  className="inline-block px-6 py-3 rounded-full text-sm font-semibold border border-[#EADBDD] bg-[#FFF9F5] text-[#292526] hover:border-[#B64F76] transition-colors"
                >
                  View Membership Plans
                </Link>
              </motion.div>
            </div>
          </FadeInUp>
        </FadeInUp>
      </section>

      <NewsletterSection />
    </div>
  );
}
