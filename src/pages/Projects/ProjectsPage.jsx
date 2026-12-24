import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import ProjectCard from '../../components/cards/ProjectCard';
import { FadeInUp, StaggerContainer, StaggerItem } from '../../components/animations/MotionPrimitives';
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
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <FadeInUp className="rounded-[2rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-12 text-center space-y-3">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Live Opportunity Directory
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292526]">
          Explore Caribbean Project Calls
        </h1>
        <p className="text-sm sm:text-base text-[#292526]/75 max-w-2xl mx-auto">
          Filter active consulting, procurement, services, and civil works tenders across the
          Caribbean. Note: Demo listings are illustrative of regional opportunities.
        </p>
      </FadeInUp>

      {/* Filter Bar */}
      <div className="editorial-card p-6 space-y-5">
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
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by category"
              className="w-full px-4 py-3 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <select
              value={selectedLocation}
              onChange={(e) => {
                setSelectedLocation(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by location"
              className="w-full px-4 py-3 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
            >
              <option value="All">All Locations</option>
              {CARIBBEAN_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort projects"
              className="w-full px-4 py-3 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
            >
              <option value="latest">Sort: Latest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="relevant">Sort: Relevant</option>
            </select>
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
      </div>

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
            <div className="text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="btn-rose-gradient px-8 py-3.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Load More Opportunities
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="editorial-card p-12 text-center space-y-4">
          <Filter className="w-10 h-10 text-[#B64F76]/60 mx-auto" />
          <h3 className="font-serif text-2xl font-semibold text-[#292526]">
            No Matching Projects Found
          </h3>
          <p className="text-sm text-[#292526]/70 max-w-md mx-auto">
            Try clearing your filters or broadening your search terms to view all available regional
            opportunities.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
