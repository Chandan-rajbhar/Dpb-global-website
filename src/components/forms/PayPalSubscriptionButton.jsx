import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function PayPalSubscriptionButton({ plan, onSuccess, onError }) {
  const containerRef = useRef(null);
  const { activateVerifiedSubscription } = useAuth();
  const [sdkReady, setSdkReady] = useState(false);
  const [sdkError, setSdkError] = useState('');

  const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;
  const planId =
    plan === 'premium_yearly'
      ? import.meta.env.VITE_PAYPAL_YEARLY_PLAN_ID
      : import.meta.env.VITE_PAYPAL_MONTHLY_PLAN_ID;

  const isConfigured =
    Boolean(clientId && planId) &&
    !clientId.includes('your-paypal-client-id') &&
    !planId.includes('XXXX') &&
    !planId.includes('YYYY');

  useEffect(() => {
    if (!isConfigured) return;

    const existingScript = document.getElementById('paypal-sdk-script');
    if (existingScript && window.paypal) {
      setSdkReady(true);
      return;
    }

    const script = document.createElement('script');
    script.id = 'paypal-sdk-script';
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
      clientId
    )}&vault=true&intent=subscription`;
    script.async = true;
    script.onload = () => setSdkReady(true);
    script.onerror = () => setSdkError('Failed to load PayPal Checkout SDK.');
    document.body.appendChild(script);
  }, [clientId, isConfigured]);

  useEffect(() => {
    if (!sdkReady || !window.paypal || !containerRef.current || !isConfigured) return;

    containerRef.current.innerHTML = '';
    try {
      window.paypal
        .Buttons({
          style: {
            shape: 'pill',
            color: 'gold',
            layout: 'vertical',
            label: 'subscribe',
          },
          createSubscription: (_data, actions) => {
            return actions.subscription.create({
              plan_id: planId,
            });
          },
          onApprove: async (data) => {
            try {
              await activateVerifiedSubscription({
                plan,
                paypalSubscriptionId: data.subscriptionID,
              });
              onSuccess?.(data.subscriptionID);
            } catch (err) {
              onError?.(err.message || 'Verification failed after PayPal approval.');
            }
          },
          onError: (err) => {
            onError?.(err?.message || 'PayPal checkout encountered an error.');
          },
        })
        .render(containerRef.current);
    } catch (err) {
      setSdkError(err.message || 'Unable to initialize PayPal button.');
    }
  }, [sdkReady, plan, planId, isConfigured, activateVerifiedSubscription, onSuccess, onError]);

  if (!isConfigured) {
    return (
      <div className="rounded-2xl bg-[#FFF9F5] border border-[#EADBDD] p-4 text-left space-y-2">
        <div className="flex items-start gap-2.5 text-xs text-[#292526]/80">
          <AlertCircle className="w-4 h-4 text-[#B64F76] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-[#292526]">PayPal Checkout Configuration Required</p>
            <p className="leading-relaxed">
              Set <code className="px-1 py-0.5 bg-[#F8E9E9] rounded">VITE_PAYPAL_CLIENT_ID</code>,{' '}
              <code className="px-1 py-0.5 bg-[#F8E9E9] rounded">
                VITE_PAYPAL_MONTHLY_PLAN_ID
              </code>
              , and{' '}
              <code className="px-1 py-0.5 bg-[#F8E9E9] rounded">VITE_PAYPAL_YEARLY_PLAN_ID</code>{' '}
              in your <code className="px-1 py-0.5 bg-[#F8E9E9] rounded">.env</code> file to enable
              live PayPal subscription billing.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (sdkError) {
    return (
      <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-xs text-rose-700">
        {sdkError}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {!sdkReady && (
        <div className="flex items-center justify-center gap-2 py-4 text-xs text-[#292526]/70">
          <Loader2 className="w-4 h-4 animate-spin text-[#B64F76]" />
          Loading secure PayPal checkout...
        </div>
      )}
      <div ref={containerRef} />
      <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#292526]/60">
        <ShieldCheck className="w-3.5 h-3.5 text-[#B64F76]" />
        Secured by PayPal Subscription Billing
      </p>
    </div>
  );
}
