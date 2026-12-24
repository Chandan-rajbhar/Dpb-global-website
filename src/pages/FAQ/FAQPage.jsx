import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FadeInUp } from '../../components/animations/MotionPrimitives';
import { useData } from '../../context/DataContext';

export default function FAQPage() {
  const { faqs } = useData();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <FadeInUp className="rounded-[2.25rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-12 text-center space-y-3">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
          <HelpCircle className="w-3.5 h-3.5" />
          Help & Support
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292526]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-[#292526]/75 max-w-xl mx-auto">
          Answers to common questions about registration, Basic vs. Premium plans, PayPal
          subscriptions, and project notifications.
        </p>
      </FadeInUp>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} className="editorial-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFF9F5] transition-colors"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B64F76]">
                    {faq.category}
                  </span>
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#292526]">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#B64F76] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#292526]/75 leading-relaxed border-t border-[#EADBDD]/60">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl bg-[#F8E9E9]/60 border border-[#EADBDD] p-8 text-center space-y-3">
        <h3 className="font-serif text-2xl font-semibold text-[#292526]">Still have questions?</h3>
        <p className="text-sm text-[#292526]/75">
          Our support team is happy to help with account, billing, or listing inquiries.
        </p>
        <Link
          to="/contact"
          className="btn-rose-gradient inline-block px-7 py-3 rounded-full text-sm font-semibold"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
