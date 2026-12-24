import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  Hammer,
  Lock,
  MapPin,
  Package,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

function getCategoryIcon(category) {
  switch (category) {
    case 'Consulting / Advisory':
      return Briefcase;
    case 'Procurement':
      return Package;
    case 'Works':
      return Hammer;
    default:
      return Sparkles;
  }
}

export default function ProjectCard({ project }) {
  const { user, savedProjectIds, toggleSavedProject, openAuthModal } = useAuth();
  const Icon = getCategoryIcon(project.category);
  const isSaved = savedProjectIds.includes(project.id);

  async function handleBookmark(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }
    await toggleSavedProject(project.id);
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="editorial-card p-5 h-full flex flex-col justify-between gap-4 transition-shadow hover:shadow-lg"
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F8E9E9] text-[#B64F76] whitespace-nowrap min-w-0 truncate">
            <Icon className="w-3 h-3 shrink-0" />
            <span className="truncate">{project.category}</span>
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {project.is_premium_only && (
              <span
                title="Full details unlocked for Premium members"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium bg-[#FFF9F5] border border-[#EADBDD] text-[#292526]/75 whitespace-nowrap"
              >
                <Lock className="w-2.5 h-2.5 text-[#B64F76]" />
                Premium
              </span>
            )}
            <button
              type="button"
              onClick={handleBookmark}
              aria-label={isSaved ? 'Remove bookmark' : 'Save project'}
              className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#B64F76] border-[#B64F76] text-white'
                  : 'bg-[#FFF9F5] border-[#EADBDD] text-[#292526]/65 hover:text-[#B64F76]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        <div>
          <Link to={`/projects/${project.id}`} className="group">
            <h3 className="font-serif text-lg font-semibold text-[#292526] group-hover:text-[#B64F76] transition-colors leading-snug line-clamp-2">
              {project.title}
            </h3>
          </Link>
          <p className="mt-2 text-xs text-[#292526]/70 line-clamp-2 leading-relaxed">
            {project.short_description}
          </p>
        </div>
      </div>

      <div className="space-y-3.5 pt-3 border-t border-[#EADBDD]/70">
        <div className="grid grid-cols-1 gap-1.5 text-[11px] text-[#292526]/75">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 truncate">
              <Building2 className="w-3.5 h-3.5 text-[#B64F76] shrink-0" />
              <span className="truncate">{project.organization}</span>
            </span>
            <span className="flex items-center gap-1 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-[#B64F76] shrink-0" />
              <span>
                {project.location}
                {project.is_remote ? ' • Remote' : ''}
              </span>
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-[#B64F76] shrink-0" />
              <span>Posted: {project.published_date}</span>
            </span>
            {project.deadline && (
              <span className="flex items-center gap-1 font-medium text-[#292526] whitespace-nowrap">
                <span>Due: {project.deadline}</span>
              </span>
            )}
          </div>
        </div>

        <Link
          to={`/projects/${project.id}`}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold bg-[#F8E9E9] text-[#B64F76] hover:bg-[#B64F76] hover:text-white transition-colors"
        >
          View Details
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}
