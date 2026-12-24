import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import { motion } from 'framer-motion';
import { FadeInUp, StaggerContainer, StaggerItem } from '../../components/animations/MotionPrimitives';
import { useData } from '../../context/DataContext';

const CATEGORIES = ['All', 'Articles', 'News & Developments', 'Tender Tips'];

export default function ArticlesPage() {
  const { articles } = useData();
  const [selectedCat, setSelectedCat] = useState('All');

  const featured = articles.find((a) => a.is_featured) || articles[0];
  const filtered = articles.filter((a) =>
    selectedCat === 'All' ? true : a.category === selectedCat
  );

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <FadeInUp className="rounded-[2.25rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-12 text-center space-y-3">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
          <BookOpen className="w-3.5 h-3.5" />
          Insights & Procurement News
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292526]">
          Articles & Regional Developments
        </h1>
        <p className="text-sm sm:text-base text-[#292526]/75 max-w-2xl mx-auto">
          Practical tender submission guidance, Caribbean procurement trends, and consulting
          growth strategies.
        </p>
      </FadeInUp>

      {/* Featured Article */}
      {featured && (
        <FadeInUp>
          <div className="editorial-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-full">
              <img
                src={featured.image_url || editorialConsultingImg}
                alt={featured.title}
                className="w-full h-72 lg:h-[380px] object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] font-semibold">
                  Featured • {featured.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#292526]/65">
                  <Calendar className="w-3.5 h-3.5" />
                  {featured.published_date}
                </span>
                <span className="inline-flex items-center gap-1 text-[#292526]/65">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.read_time}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526] leading-snug">
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base text-[#292526]/75 leading-relaxed">
                {featured.excerpt}
              </p>
              <Link
                to={`/articles/${featured.slug}`}
                className="btn-rose-gradient inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
              >
                Read Full Article
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeInUp>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              selectedCat === cat
                ? 'bg-[#B64F76] text-white'
                : 'bg-white border border-[#EADBDD] text-[#292526]/80 hover:border-[#B64F76]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Article Grid */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((article, idx) => (
          <StaggerItem key={article.id}>
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="editorial-card overflow-hidden flex flex-col justify-between h-full"
            >
            <div>
              <img
                src={article.image_url || (idx % 2 === 0 ? heroWorkspaceImg : editorialConsultingImg)}
                alt={article.title}
                className="w-full h-48 object-cover border-b border-[#EADBDD]"
              />
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] font-semibold">
                    {article.category}
                  </span>
                  <span className="text-[#292526]/60">{article.published_date}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#292526] leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-[#292526]/70 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <Link
                to={`/articles/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B64F76] hover:underline"
              >
                Read More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.article>
        </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
