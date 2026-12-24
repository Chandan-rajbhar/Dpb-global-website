import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, HelpCircle, MessageSquare, Search, Sparkles } from 'lucide-react';
import heroWorkspaceImg from '../../assets/hero-workspace.jpg';
import {
  AnimatedWords,
  FadeInUp,
  MotionCard,
  easeEditorial,
} from '../../components/animations/MotionPrimitives';
import { useData } from '../../context/DataContext';

export default function FAQPage() {
  const { faqs } = useData();
  const [openIndex, setOpenIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(faqs.map((f) => f.category).filter(Boolean)));
    return ['All', ...unique];
  }, [faqs]);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqs.filter((faq) => {
      if (selectedCategory !== 'All' && faq.category !== selectedCategory) return false;
      if (q) {
        const hay = `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [faqs, selectedCategory, searchQuery]);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.img
          src={heroWorkspaceImg}
          alt="Modern Caribbean consulting workspace"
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
            <AnimatedWords words={['Frequently', 'Asked', 'Questions']} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeEditorial }}
            className="text-lg sm:text-xl font-semibold text-white/95"
          >
            Help &amp; Support.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: easeEditorial }}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto"
          >
            Answers to common questions about registration, Basic vs. Premium plans, PayPal
            subscriptions, and Monday &amp; Thursday project notifications.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: easeEditorial }}
            className="flex flex-wrap items-center justify-center gap-4 pt-3"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <a
                href="#faq-list"
                className="btn-rose-gradient inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold shadow-lg"
              >
                Browse Answers
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white border border-white/45 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                Contact Support
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div id="faq-list" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <FadeInUp className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F8E9E9] border border-[#EADBDD] text-xs font-semibold uppercase tracking-[0.2em] text-[#B64F76]">
            <HelpCircle className="w-3.5 h-3.5" />
            Common Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#292526]">
            Everything You Need to Know
          </h2>
          <p className="text-sm sm:text-base text-[#292526]/70">
            Filter by topic or search below to find quick answers about Project Calls.
          </p>
        </FadeInUp>

        {/* Search & Category Filter Bar */}
        <FadeInUp delay={0.05} className="editorial-card p-5 sm:p-6 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#B64F76] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(0);
              }}
              placeholder="Search questions, billing, PayPal, or notifications..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FFF9F5] border border-[#EADBDD] text-sm focus:outline-none focus:border-[#B64F76]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSelectedCategory(cat);
                  setOpenIndex(0);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#B64F76] text-white shadow-sm'
                    : 'bg-[#FFF9F5] border border-[#EADBDD] text-[#292526]/80 hover:border-[#B64F76]'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </FadeInUp>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Support Card */}
          <MotionCard className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="rounded-[2rem] bg-[#4A1829] text-white p-8 space-y-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F8E9E9] flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#F8E9E9]/85">
                  <Sparkles className="w-3.5 h-3.5" />
                  Member Support
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  Still have questions?
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Our support team is happy to help with account setup, billing, or project listing
                  inquiries.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/15 text-xs">
                <div className="rounded-2xl bg-white/10 p-3.5 space-y-1">
                  <p className="text-white/65">Response Time</p>
                  <p className="font-semibold text-white text-sm">1 Business Day</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 space-y-1">
                  <p className="text-white/65">Alert Schedule</p>
                  <p className="font-semibold text-white text-sm">Mon &amp; Thu</p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    className="btn-rose-gradient w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg"
                  >
                    Contact Support
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/pricing"
                    className="w-full py-3 rounded-full text-sm font-semibold border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors inline-flex items-center justify-center"
                  >
                    View Membership Plans
                  </Link>
                </motion.div>
              </div>
            </div>
          </MotionCard>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25), ease: easeEditorial }}
                    className={`editorial-card overflow-hidden transition-all ${
                      isOpen
                        ? 'border-[#B64F76]/60 shadow-lg ring-1 ring-[#B64F76]/15'
                        : 'hover:border-[#B64F76]/40 hover:shadow-md'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFF9F5]/70 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`w-10 h-10 rounded-xl font-serif text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#B64F76] text-white'
                              : 'bg-[#F8E9E9] text-[#B64F76]'
                          }`}
                        >
                          {num}
                        </span>
                        <div className="space-y-1">
                          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B64F76]">
                            {faq.category}
                          </span>
                          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#292526]">
                            {faq.question}
                          </h3>
                        </div>
                      </div>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen ? 'bg-[#B64F76] text-white' : 'bg-[#F8E9E9] text-[#B64F76]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: easeEditorial }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-3 sm:pl-20 text-sm sm:text-base text-[#292526]/75 leading-relaxed border-t border-[#EADBDD]/60">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <FadeInUp className="editorial-card p-12 text-center space-y-4">
                <HelpCircle className="w-10 h-10 text-[#B64F76]/60 mx-auto" />
                <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                  No Matching Questions Found
                </h3>
                <p className="text-sm text-[#292526]/70 max-w-md mx-auto">
                  Try clearing your search or selecting another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setOpenIndex(0);
                  }}
                  className="btn-rose-gradient px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </FadeInUp>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
