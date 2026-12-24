import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, Sparkles, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeInUp } from '../../components/animations/MotionPrimitives';
import PayPalSubscriptionButton from '../../components/forms/PayPalSubscriptionButton';
import { useAuth } from '../../context/AuthContext';

export default function PricingPage() {
  const [billing, setBilling] = useState('yearly'); // monthly | yearly
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const { user, payments, cancelSubscription, openAuthModal } = useAuth();

  const premiumPlanKey = billing === 'yearly' ? 'premium_yearly' : 'premium_monthly';
  const premiumPrice = billing === 'yearly' ? '$199' : '$20';
  const premiumCycle = billing === 'yearly' ? '/ year' : '/ month';

  function handleSelectPremium() {
    if (!user) {
      openAuthModal('signup');
      return;
    }
    setCheckoutSuccess('');
    setCheckoutError('');
    setSelectedPlan(premiumPlanKey);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <FadeInUp className="rounded-[2.25rem] bg-[#F8E9E9]/70 border border-[#EADBDD] p-8 sm:p-12 text-center space-y-5">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#EADBDD] text-xs font-semibold uppercase tracking-widest text-[#B64F76]">
          <Sparkles className="w-3.5 h-3.5" />
          Transparent Membership
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292526]">
          Plans & Subscription Pricing
        </h1>
        <p className="text-sm sm:text-base text-[#292526]/75 max-w-2xl mx-auto">
          Start free with our Basic tier, or upgrade to Premium for unrestricted access to every
          Caribbean tender specification and submission link.
        </p>

        {/* Billing Toggle */}
        <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-[#EADBDD] shadow-xs">
          <button
            type="button"
            onClick={() => {
              setBilling('monthly');
              setSelectedPlan(null);
            }}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              billing === 'monthly' ? 'bg-[#B64F76] text-white' : 'text-[#292526]/75'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => {
              setBilling('yearly');
              setSelectedPlan(null);
            }}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer ${
              billing === 'yearly' ? 'bg-[#B64F76] text-white' : 'text-[#292526]/75'
            }`}
          >
            Yearly
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                billing === 'yearly' ? 'bg-white text-[#B64F76]' : 'bg-[#F8E9E9] text-[#B64F76]'
              }`}
            >
              Save 25%
            </span>
          </button>
        </div>
      </FadeInUp>

      {/* Checkout Feedback */}
      {checkoutSuccess && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-center gap-3 text-sm text-emerald-800">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{checkoutSuccess}</span>
        </div>
      )}
      {checkoutError && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5 flex items-center gap-3 text-sm text-rose-800">
          <XCircle className="w-5 h-5 shrink-0" />
          <span>{checkoutError}</span>
        </div>
      )}

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Basic */}
        <FadeInUp>
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className="editorial-card p-8 flex flex-col justify-between space-y-6 h-full"
          >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#F8E9E9] text-[#B64F76] text-xs font-semibold uppercase tracking-wider">
                Basic
              </span>
              {user?.plan === 'basic' && (
                <span className="text-xs font-semibold text-[#B64F76]">Current Plan</span>
              )}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-4xl font-bold text-[#292526]">Free</span>
              <span className="text-sm text-[#292526]/65">/ forever</span>
            </div>
            <p className="text-sm text-[#292526]/75">
              Great for consultants who want high-level regional awareness before actively bidding.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-[#292526]/85">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Limited project details
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Email notifications
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Tender submission resources
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Newsletter
              </li>
            </ul>
          </div>

          {user ? (
            <Link
              to="/dashboard"
              className="w-full text-center py-3 rounded-full border border-[#EADBDD] bg-[#FFF9F5] text-sm font-semibold text-[#292526] hover:border-[#B64F76]"
            >
              {user.plan === 'basic' ? 'Active in Dashboard' : 'Go to Dashboard'}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="w-full text-center py-3 rounded-full border border-[#EADBDD] bg-[#FFF9F5] text-sm font-semibold text-[#292526] hover:border-[#B64F76] cursor-pointer"
            >
              Select Basic Plan
            </button>
          )}
          </motion.div>
        </FadeInUp>

        {/* Premium */}
        <FadeInUp delay={0.1}>
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className="rounded-[1.5rem] bg-[#F8E9E9] border-2 border-[#B64F76] p-8 flex flex-col justify-between space-y-6 shadow-md h-full"
          >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#B64F76] text-white text-xs font-semibold uppercase tracking-wider">
                {billing === 'yearly' ? 'Premium Yearly' : 'Premium Monthly'}
              </span>
              <span className="text-xs font-semibold text-[#B64F76]">
                {billing === 'yearly' ? '25% Yearly Savings' : 'Flexible Monthly'}
              </span>
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-4xl font-bold text-[#292526]">{premiumPrice}</span>
              <span className="text-sm text-[#292526]/70">{premiumCycle}</span>
            </div>
            <p className="text-sm text-[#292526]/80">
              Full access for active consultants, contractors, and SMEs bidding on regional tenders.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-[#292526]/90">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Full access to project listings
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Email notifications
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Tender submission resources
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B64F76]" />
                Newsletter
              </li>
            </ul>
          </div>

          {user?.plan === premiumPlanKey ? (
            <div className="space-y-2.5">
              <div className="w-full text-center py-3 rounded-full bg-white text-[#B64F76] text-sm font-semibold border border-[#B64F76]">
                Current Active Plan
              </div>
              <button
                type="button"
                onClick={cancelSubscription}
                className="w-full text-center text-xs text-[#292526]/70 hover:text-rose-700 underline cursor-pointer"
              >
                Cancel Subscription
              </button>
            </div>
          ) : selectedPlan === premiumPlanKey ? (
            <div className="bg-white rounded-2xl p-4 border border-[#EADBDD]">
              <PayPalSubscriptionButton
                plan={premiumPlanKey}
                onSuccess={() => {
                  setCheckoutSuccess('Your PayPal subscription has been verified and activated!');
                  setSelectedPlan(null);
                }}
                onError={(msg) => setCheckoutError(msg)}
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={handleSelectPremium}
              className="btn-rose-gradient w-full py-3.5 rounded-full text-sm font-semibold cursor-pointer"
            >
              {user ? 'Upgrade with PayPal' : 'Select Premium Plan'}
            </button>
          )}
          </motion.div>
        </FadeInUp>
      </div>

      {/* Logged-in Subscription Status & Payment History */}
      {user && (
        <div className="max-w-4xl mx-auto editorial-card p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EADBDD] pb-4">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-[#B64F76]" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#292526]">
                  Your Subscription & Payment History
                </h2>
                <p className="text-xs text-[#292526]/65">
                  Current Plan: <strong className="uppercase">{user.plan.replace('_', ' ')}</strong>{' '}
                  ({user.subscription_status})
                </p>
              </div>
            </div>
            <Link
              to="/dashboard/subscription"
              className="text-sm font-semibold text-[#B64F76] hover:underline"
            >
              Manage in Dashboard →
            </Link>
          </div>

          {payments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-wider text-[#292526]/60 border-b border-[#EADBDD]">
                    <th className="pb-2">Date</th>
                    <th className="pb-2">Plan</th>
                    <th className="pb-2">Amount</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EADBDD]/60">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3">{new Date(p.created_at).toLocaleDateString()}</td>
                      <td className="py-3 capitalize">{p.plan.replace('_', ' ')}</td>
                      <td className="py-3 font-medium">${p.amount} USD</td>
                      <td className="py-3 capitalize text-[#B64F76] font-medium">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-[#292526]/65">No payment records on file yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
