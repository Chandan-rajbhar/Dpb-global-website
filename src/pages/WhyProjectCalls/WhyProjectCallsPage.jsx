import { Link } from 'react-router-dom';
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
import { FadeInUp, StaggerContainer, StaggerItem } from '../../components/animations/MotionPrimitives';
import NewsletterSection from '../../components/forms/NewsletterSection';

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
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src={whyHeroBgImg}
          alt="Modern Caribbean glass-and-timber office pavilion at golden hour"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#292526]/65 via-[#292526]/55 to-[#292526]/75"
          aria-hidden="true"
        />
        <FadeInUp className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-white space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Why Project Calls?
          </h1>
          <p className="text-lg sm:text-xl font-semibold text-white/95">
            The Project Calls Advantage.
          </p>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto">
            Why 1,500+ Caribbean professionals rely on Project Calls—designed as a growth engine
            for independent consultants, service providers, and contracting firms across the
            region.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link
              to="/projects"
              className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-lg"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              View Membership Plans
            </Link>
          </div>
        </FadeInUp>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div className="editorial-card p-8 space-y-4 h-full hover:border-[#B64F76]/40 transition-colors">
                  <div className="w-12 h-12 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-[#292526]">{item.title}</h2>
                  <p className="text-sm text-[#292526]/75 leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="rounded-[2rem] bg-[#4A1829] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Ready to Streamline Your Opportunity Pipeline?
            </h2>
            <p className="text-sm text-white/80">
              Start free today or unlock full tender specifications with Premium.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/projects"
              className="px-6 py-3 rounded-full bg-[#F8E9E9] text-[#292526] text-sm font-semibold hover:bg-white transition-colors"
            >
              Explore Projects
            </Link>
            <Link
              to="/signup"
              className="btn-rose-gradient px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeInUp>
      </section>

      <NewsletterSection />
    </div>
  );
}
