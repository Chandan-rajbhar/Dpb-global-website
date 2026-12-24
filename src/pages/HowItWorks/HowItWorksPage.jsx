import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  CreditCard,
  FileSearch,
  Send,
  UserPlus,
} from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '../../components/animations/MotionPrimitives';
import NewsletterSection from '../../components/forms/NewsletterSection';
import { useAuth } from '../../context/AuthContext';

const STEPS = [
  {
    step: 'Step 01',
    icon: UserPlus,
    title: 'Register Your Account',
    description:
      'Create your free Project Calls account in seconds using your name, optional company name, and email address.',
  },
  {
    step: 'Step 02',
    icon: CreditCard,
    title: 'Select a Subscription Plan',
    description:
      'Start with our free Basic plan for high-level awareness, or upgrade to Premium ($20/month or $199/year) for full tender specifications.',
  },
  {
    step: 'Step 03',
    icon: FileSearch,
    title: 'Discover Projects',
    description:
      'Search and filter active opportunities by Caribbean country, category (Consulting, Procurement, Services, Works), or remote eligibility.',
  },
  {
    step: 'Step 04',
    icon: CheckCircle2,
    title: 'Review Project Details',
    description:
      'Bookmark promising calls, inspect the scope of work, verify eligibility criteria, and check submission deadlines.',
  },
  {
    step: 'Step 05',
    icon: Send,
    title: 'Respond to Suitable Opportunities',
    description:
      'Use our tender resources and compliance checklists to prepare a strong bid, then submit directly via the official issuing portal.',
  },
  {
    step: 'Step 06',
    icon: Bell,
    title: 'Receive Email Notifications',
    description:
      'Customize your alert preferences in your dashboard to receive curated Monday & Thursday project digests right in your inbox.',
  },
];

export default function HowItWorksPage() {
  const { openAuthModal } = useAuth();

  return (
    <div className="space-y-16 py-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="rounded-[2.25rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-14 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
            Step-by-Step Guide
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292526]">
            How Project Calls Works
          </h1>
          <p className="text-base text-[#292526]/75 max-w-2xl mx-auto">
            From registration to submitting winning Caribbean proposals—here is how our platform
            supports your workflow.
          </p>
        </FadeInUp>
      </section>

      {/* Connected Timeline Cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="relative space-y-6">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.step}>
                <div className="editorial-card p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#F8E9E9] text-[#B64F76] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
                      {item.step}
                    </span>
                    <h2 className="font-serif text-2xl font-semibold text-[#292526]">{item.title}</h2>
                    <p className="text-sm sm:text-base text-[#292526]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <div className="mt-10 text-center flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => openAuthModal('signup')}
            className="btn-rose-gradient px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            Create Your Free Account
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            to="/projects"
            className="px-8 py-3.5 rounded-full text-sm font-semibold border border-[#EADBDD] bg-white text-[#292526] hover:border-[#B64F76]"
          >
            Browse Opportunities
          </Link>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
