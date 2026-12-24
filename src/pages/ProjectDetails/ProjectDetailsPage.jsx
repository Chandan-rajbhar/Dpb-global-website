import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ExternalLink,
  FileText,
  Lock,
  MapPin,
  Share2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { FadeInUp } from '../../components/animations/MotionPrimitives';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { projects } = useData();
  const { user, isPremium, savedProjectIds, toggleSavedProject, openAuthModal } = useAuth();
  const [copied, setCopied] = useState(false);

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#292526]">Project Not Found</h1>
        <p className="text-sm text-[#292526]/70">
          This listing may have been removed or is no longer available.
        </p>
        <Link
          to="/projects"
          className="btn-rose-gradient inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const isSaved = savedProjectIds.includes(project.id);
  const canViewFull = !project.is_premium_only || isPremium;

  async function handleBookmark() {
    if (!user) {
      openAuthModal('login');
      return;
    }
    await toggleSavedProject(project.id);
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#292526]/80 hover:text-[#B64F76] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleBookmark}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#B64F76] border-[#B64F76] text-white'
                : 'bg-white border-[#EADBDD] text-[#292526] hover:border-[#B64F76]'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Saved' : 'Save Project'}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-white border border-[#EADBDD] text-[#292526] hover:border-[#B64F76] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#B64F76]" />
                Link Copied
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                Share
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Header Card */}
      <FadeInUp>
        <div className="rounded-[2rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-1 rounded-full bg-white text-[#B64F76] text-xs font-semibold border border-[#EADBDD]">
              {project.category}
            </span>
            <span className="px-3.5 py-1 rounded-full bg-white/80 text-[#292526] text-xs font-medium border border-[#EADBDD]">
              Ref: {project.reference_number}
            </span>
            {project.is_remote && (
              <span className="px-3.5 py-1 rounded-full bg-[#B64F76] text-white text-xs font-semibold">
                Remote Eligible
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526] leading-tight">
            {project.title}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-sm">
            <div className="flex items-center gap-2.5 text-[#292526]/80">
              <Building2 className="w-4 h-4 text-[#B64F76] shrink-0" />
              <span>{project.organization}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#292526]/80">
              <MapPin className="w-4 h-4 text-[#B64F76] shrink-0" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#292526]/80">
              <Calendar className="w-4 h-4 text-[#B64F76] shrink-0" />
              <span>Posted: {project.published_date}</span>
            </div>
            <div className="flex items-center gap-2.5 font-semibold text-[#292526]">
              <Calendar className="w-4 h-4 text-[#B64F76] shrink-0" />
              <span>Deadline: {project.deadline || 'See source notice'}</span>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* Body Content */}
      <div className="editorial-card p-8 sm:p-10 space-y-8">
        <div className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-[#292526]">Project Overview</h2>
          <p className="text-[#292526]/80 leading-relaxed">{project.short_description}</p>
        </div>

        {canViewFull ? (
          <>
            <div className="space-y-3 pt-4 border-t border-[#EADBDD]">
              <h3 className="font-serif text-xl font-semibold text-[#292526]">
                Detailed Description
              </h3>
              <p className="text-[#292526]/80 leading-relaxed whitespace-pre-line">
                {project.full_description}
              </p>
            </div>

            {project.scope_of_work?.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-[#EADBDD]">
                <h3 className="font-serif text-xl font-semibold text-[#292526]">Scope of Work</h3>
                <ul className="space-y-2.5">
                  {project.scope_of_work.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#292526]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#B64F76] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.eligibility_requirements?.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-[#EADBDD]">
                <h3 className="font-serif text-xl font-semibold text-[#292526]">
                  Eligibility Requirements
                </h3>
                <ul className="space-y-2.5">
                  {project.eligibility_requirements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#292526]/80">
                      <FileText className="w-4 h-4 text-[#B64F76] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.submission_instructions && (
              <div className="rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] p-6 space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#292526]">
                  Submission Instructions
                </h3>
                <p className="text-sm text-[#292526]/80 leading-relaxed">
                  {project.submission_instructions}
                </p>
              </div>
            )}

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              {project.source_url ? (
                <a
                  href={project.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold"
                >
                  Apply / Visit Original Source
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-sm text-[#292526]/65">
                  Official portal link not provided for this demo entry.
                </span>
              )}
            </div>
          </>
        ) : (
          /* Basic / Guest Upgrade Gate */
          <div className="rounded-3xl bg-gradient-to-br from-[#F8E9E9] to-[#FFF9F5] border-2 border-[#B64F76]/30 p-8 sm:p-10 text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#B64F76] flex items-center justify-center mx-auto shadow-xs border border-[#EADBDD]">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
                <Sparkles className="w-3.5 h-3.5" />
                Premium Member Access
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526]">
                Unlock Full Tender Specifications & Submission Links
              </h3>
              <p className="text-sm text-[#292526]/75 leading-relaxed">
                Your current {user ? 'Basic' : 'Guest'} view includes the summary above. Upgrade to
                Project Calls Premium ($20/month or $199/year) to read the complete scope of work,
                eligibility criteria, and direct submission instructions.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to={user ? '/dashboard/subscription' : '/pricing'}
                className="btn-rose-gradient px-7 py-3 rounded-full text-sm font-semibold"
              >
                Upgrade to Premium
              </Link>
              {!user && (
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="px-7 py-3 rounded-full text-sm font-semibold bg-white border border-[#EADBDD] text-[#292526] hover:border-[#B64F76] cursor-pointer"
                >
                  Login to Your Account
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
