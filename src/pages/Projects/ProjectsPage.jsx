import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Filter, RotateCcw, Search } from 'lucide-react';
import projectsHeroBgImg from '../../assets/projects-hero-bg.jpg';
import ProjectCard from '../../components/cards/ProjectCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  AnimatedWords,
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
import { CARIBBEAN_LOCATIONS } from '../../data/seedData';
import { useData } from '../../context/DataContext';

const PAGE_SIZE = 6;

export default function ProjectsPage() {
  const { projects, categories } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState('latest'); // latest | oldest | relevant
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  function clearFilters() {
    setQuery('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setRemoteOnly(false);
    setSortBy('latest');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  }

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = projects
      .filter((p) => p.status !== 'draft')
      .filter((p) => {
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (selectedLocation !== 'All' && p.location !== selectedLocation) return false;
        if (remoteOnly && !p.is_remote) return false;
        if (q) {
          const hay =
            `${p.title} ${p.organization} ${p.location} ${p.category} ${p.short_description} ${p.reference_number}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.published_date) - new Date(b.published_date);
      }
      if (sortBy === 'relevant' && q) {
        const aTitleMatch = a.title.toLowerCase().includes(q) ? 1 : 0;
        const bTitleMatch = b.title.toLowerCase().includes(q) ? 1 : 0;
        if (aTitleMatch !== bTitleMatch) return bTitleMatch - aTitleMatch;
      }
      return new Date(b.published_date) - new Date(a.published_date);
    });
  }, [projects, query, selectedCategory, selectedLocation, remoteOnly, sortBy]);

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.img
          src={projectsHeroBgImg}
          alt="Modern sustainable Caribbean coastal buildings at golden hour sunset"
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
            <AnimatedWords words={['Explore', 'Caribbean', 'Project', 'Calls']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeEditorial }}
            className="text-lg sm:text-xl font-semibold text-white/95"
          >
            Live Opportunity Directory.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: easeEditorial }}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto"
          >
            Filter active consulting, procurement, services, and civil works tenders across the
            Caribbean. Note: Demo listings are illustrative of regional opportunities.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: easeEditorial }}
            className="flex flex-wrap items-center justify-center gap-4 pt-3"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <a
                href="#projects-directory"
                className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-lg"
              >
                Browse Live Tenders
                <ArrowRight className="w-4 h-4" />
              </a>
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

      <div id="projects-directory" className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Filter Bar */}
        <FadeInUp className="editorial-card p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* Search */}
          <div className="lg:col-span-4 relative">
            <Search className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search title, agency, or keyword..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
            />
          </div>

          {/* Category */}
          <div className="lg:col-span-3">
            <Select
              value={selectedCategory}
              onValueChange={(val) => {
                setSelectedCategory(val);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              <SelectTrigger aria-label="Filter by category" className="rounded-full">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <Select
              value={selectedLocation}
              onValueChange={(val) => {
                setSelectedLocation(val);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              <SelectTrigger aria-label="Filter by location" className="rounded-full">
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Locations</SelectItem>
                {CARIBBEAN_LOCATIONS.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger aria-label="Sort projects" className="rounded-full">
                <SelectValue placeholder="Sort: Latest" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Sort: Latest</SelectItem>
                <SelectItem value="oldest">Sort: Oldest</SelectItem>
                <SelectItem value="relevant">Sort: Relevant</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#EADBDD]/70">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#292526]">
              <input
                type="checkbox"
                checked={remoteOnly}
                onChange={(e) => {
                  setRemoteOnly(e.target.checked);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-4 h-4 accent-[#B64F76] rounded"
              />
              Remote-Only Opportunities
            </label>

            <span className="text-xs text-[#292526]/65">
              Showing <strong className="text-[#292526]">{displayedProjects.length}</strong> of{' '}
              <strong className="text-[#292526]">{filteredProjects.length}</strong> matching
              projects
            </span>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#F8E9E9] text-[#B64F76] hover:bg-[#B64F76] hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear Filters
          </button>
        </div>
      </FadeInUp>

      {/* Results Grid */}
      {displayedProjects.length > 0 ? (
        <div className="space-y-10">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {hasMore && (
            <FadeInUp className="text-center">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="btn-rose-gradient px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Load More Opportunities
              </motion.button>
            </FadeInUp>
          )}
        </div>
      ) : (
        <FadeInUp className="editorial-card p-12 text-center space-y-4">
          <Filter className="w-10 h-10 text-[#B64F76]/60 mx-auto" />
          <h3 className="font-serif text-2xl font-semibold text-[#292526]">
            No Matching Projects Found
          </h3>
          <p className="text-sm text-[#292526]/70 max-w-md mx-auto">
            Try clearing your filters or broadening your search terms to view all available regional
            opportunities.
          </p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={clearFilters}
            className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
          >
            Reset All Filters
          </motion.button>
        </FadeInUp>
      )}
      </div>
    </div>
  );
}
