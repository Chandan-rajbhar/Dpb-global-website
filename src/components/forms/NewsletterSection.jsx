import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { FadeInUp } from '../animations/MotionPrimitives';

export default function NewsletterSection() {
  const { subscribeNewsletter } = useData();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [msg, setMsg] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setMsg('You are subscribed to Project Calls updates!');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMsg(err.message || 'Subscription failed.');
    }
  }

  return (
    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <FadeInUp>
        <div className="rounded-[2rem] bg-gradient-to-br from-[#F8E9E9] via-[#FFF9F5] to-[#F8E9E9] border border-[#EADBDD] p-8 sm:p-12 lg:p-16 shadow-sm">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
              <Mail className="w-3.5 h-3.5" />
              Stay Ahead of Deadlines
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292526]">
              Never Miss a Caribbean Tender or Consulting Call
            </h2>
            <p className="text-[#292526]/75 text-base leading-relaxed">
              Join 1,500+ regional professionals receiving curated project alerts, tender tips, and
              procurement insights directly in their inbox.
            </p>

            <form
              onSubmit={onSubmit}
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-xl mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your professional email..."
                className="flex-1 px-5 py-3.5 rounded-full bg-white border border-[#EADBDD] text-sm text-[#292526] placeholder:text-[#292526]/45 focus:outline-none focus:border-[#B64F76]"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-rose-gradient px-7 py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === 'loading' ? 'Subscribing...' : 'Subscribe Free'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {status === 'success' && (
              <p className="text-sm font-medium text-[#B64F76] inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {msg}
              </p>
            )}
            {status === 'error' && <p className="text-sm text-rose-700">{msg}</p>}
          </div>
        </div>
      </FadeInUp>
    </section>
  );
}
