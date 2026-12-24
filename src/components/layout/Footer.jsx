import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe, Mail, MapPin, Share2 } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useData } from '../../context/DataContext';

export default function Footer() {
  const { categories, subscribeNewsletter } = useData();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setMessage('Subscribed! Look out for Monday & Thursday updates.');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Unable to subscribe.');
    }
  }

  return (
    <footer className="bg-[#292526] text-white mt-20">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo light />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Connecting Caribbean consultants, contractors, and SMEs with centralized public-sector,
              regional, and donor-funded project opportunities.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Project Calls LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B64F76] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="https://projectcalls.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Project Calls Website"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B64F76] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Contact Project Calls"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B64F76] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-medium text-[#F8E9E9]">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/about" className="hover:text-[#F8E9E9] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/why-project-calls" className="hover:text-[#F8E9E9] transition-colors">
                  Why Project Calls
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#F8E9E9] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#F8E9E9] transition-colors">
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-[#F8E9E9] transition-colors">
                  Articles & News
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#F8E9E9] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-medium text-[#F8E9E9]">Categories</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/projects?category=${encodeURIComponent(cat)}`}
                    className="hover:text-[#F8E9E9] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2 space-y-1.5 text-xs text-white/60">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B64F76]" />
                Serving the Caribbean Region
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#B64F76]" />
                support@projectcalls.com
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-medium text-[#F8E9E9]">
              Weekly Opportunity Digest
            </h4>
            <p className="text-sm text-white/75 leading-relaxed">
              Receive curated Caribbean tenders, RFPs, and consulting calls every Monday & Thursday.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#B64F76]"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-rose-gradient px-5 py-2.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {status === 'success' && (
                <p className="text-xs text-[#F8E9E9] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B64F76]" />
                  {message}
                </p>
              )}
              {status === 'error' && <p className="text-xs text-rose-300">{message}</p>}
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Project Calls Caribbean. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/faq" className="hover:text-white transition-colors">
              Terms & Policies
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
