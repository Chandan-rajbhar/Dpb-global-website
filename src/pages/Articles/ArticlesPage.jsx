import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import articlesHeroBgImg from '../../assets/articles-hero-bg.jpg';
import editorialConsultingImg from '../../assets/editorial-consulting.jpg';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import { motion } from 'framer-motion';
import {
  AnimatedWords,
  FadeInUp,
  MotionCard,
  ParallaxFrame,
  StaggerContainer,
  StaggerItem,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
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
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.img
          src={articlesHeroBgImg}
          alt="Modern Caribbean executive study and reading lounge at golden hour"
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
            <AnimatedWords words={['Articles', '&', 'Regional', 'Developments']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeEditorial }}
            className="text-lg sm:text-xl font-semibold text-white/95"
          >
            Insights &amp; Procurement News.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: easeEditorial }}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto"
          >
            Practical tender submission guidance, Caribbean procurement trends, and consulting
            growth strategies to help you prepare stronger winning bids.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: easeEditorial }}
            className="flex flex-wrap items-center justify-center gap-4 pt-3"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <a
                href="#articles-feed"
                className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-lg"
              >
                Read Latest Insights
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                Browse Live Projects
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div id="articles-feed" className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Featured Article */}
        {featured && (
          <MotionCard>
            <div className="group editorial-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center hover:border-[#B64F76]/45 hover:shadow-lg transition-all">
              <div className="lg:col-span-6 h-full overflow-hidden">
                <ParallaxFrame className="h-full">
                  <img
                    src={featured.image_url || editorialConsultingImg}
                    alt={featured.title}
                    className="w-full h-72 lg:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </ParallaxFrame>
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
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292526] group-hover:text-[#B64F76] transition-colors leading-snug">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-[#292526]/75 leading-relaxed">
                  {featured.excerpt}
                </p>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block">
                  <Link
                    to={`/articles/${featured.slug}`}
                    className="btn-rose-gradient inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </MotionCard>
        )}

      {/* Category Filter */}
      <FadeInUp className="flex flex-wrap items-center gap-2.5">
        {CATEGORIES.map((cat) => (
          <motion.button
            key={cat}
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelectedCat(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              selectedCat === cat
                ? 'bg-[#B64F76] text-white shadow-sm'
                : 'bg-white border border-[#EADBDD] text-[#292526]/80 hover:border-[#B64F76]'
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </FadeInUp>

      {/* Article Grid */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((article, idx) => (
          <StaggerItem key={article.id}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: easeEditorial }}
              className="group editorial-card overflow-hidden flex flex-col justify-between h-full hover:border-[#B64F76]/45 hover:shadow-lg transition-all"
            >
            <div>
              <div className="overflow-hidden border-b border-[#EADBDD]">
                <img
                  src={article.image_url || (idx % 2 === 0 ? heroWorkspaceImg : editorialConsultingImg)}
                  alt={article.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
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
    </div>
  );
}
