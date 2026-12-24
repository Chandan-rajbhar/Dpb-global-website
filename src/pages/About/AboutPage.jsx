import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe2, HeartHandshake, Sparkles, Target, Users } from 'lucide-react';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import { FadeInUp, StaggerContainer, StaggerItem } from '../../components/animations/MotionPrimitives';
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
    <div className="space-y-16 py-12">
      {/* Intro */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="rounded-[2.25rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
              <Sparkles className="w-3.5 h-3.5" />
              About Project Calls
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292526] leading-tight">
              Elevating Caribbean Talent Through Centralized Opportunity Access
            </h1>
            <p className="text-base text-[#292526]/75 leading-relaxed">
              Project Calls provides a comprehensive listing of short-term project opportunities in
              the Caribbean. Currently, email notifications with the latest Caribbean tenders and
              project opportunities are dispatched every Monday and Thursday.
            </p>
            <Link
              to="/projects"
              className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold"
            >
              Browse Live Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] overflow-hidden border border-[#EADBDD] shadow-lg">
              <img
                src={editorialConsultingImg}
                alt="Caribbean professionals collaborating on project proposals"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>
        </FadeInUp>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeInUp>
            <div className="editorial-card p-8 sm:p-10 space-y-4 h-full">
              <div className="w-12 h-12 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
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
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <div className="rounded-[1.5rem] bg-[#4A1829] text-white p-8 sm:p-10 space-y-4 h-full shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F8E9E9] flex items-center justify-center">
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
          </FadeInUp>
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
                <div className="editorial-card p-7 space-y-4 h-full">
                  <div className="w-11 h-11 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#292526]">{item.title}</h3>
                  <p className="text-sm text-[#292526]/75 leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Editorial Feature */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="editorial-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 h-full">
            <img
              src={heroWorkspaceImg}
              alt="Modern Caribbean consulting desk"
              className="w-full h-72 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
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
              <Link
                to="/why-project-calls"
                className="btn-rose-gradient px-6 py-3 rounded-full text-sm font-semibold"
              >
                Why Choose Us
              </Link>
              <Link
                to="/pricing"
                className="px-6 py-3 rounded-full text-sm font-semibold border border-[#EADBDD] bg-[#FFF9F5] text-[#292526] hover:border-[#B64F76]"
              >
                View Membership Plans
              </Link>
            </div>
          </div>
        </FadeInUp>
      </section>

      <NewsletterSection />
    </div>
  );
}
