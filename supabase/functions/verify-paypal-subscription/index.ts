// Supabase Edge Function: Verify PayPal Subscription Server-Side
// Deploy with: supabase functions deploy verify-paypal-subscription

import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  try {
    const { subscriptionId, plan, userId } = await req.json()
    if (!subscriptionId || !plan || !userId) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 })
    }

    const paypalClientId = Deno.env.get('PAYPAL_CLIENT_ID')
    const paypalSecret = Deno.env.get('PAYPAL_SECRET')
    const paypalBase = Deno.env.get('PAYPAL_API_BASE') || 'https://api-m.paypal.com'

    // 1. Obtain PayPal OAuth access token
    const authRes = await fetch(`${paypalBase}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${btoa(`${paypalClientId}:${paypalSecret}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    })
    const { access_token } = await authRes.json()

    // 2. Verify subscription status directly with PayPal
    const subRes = await fetch(`${paypalBase}/v1/billing/subscriptions/${subscriptionId}`, {
      headers: { Authorization: `Bearer ${access_token}` },
    })
    const subData = await subRes.json()

    if (subData.status !== 'ACTIVE' && subData.status !== 'APPROVED') {
      return new Response(JSON.stringify({ error: 'Subscription not active on PayPal' }), { status: 402 })
    }

    // 3. Update Supabase subscription and payment record using service role key
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    const amount = plan === 'premium_yearly' ? 199.0 : 20.0
    const nextEnd = new Date()
    if (plan === 'premium_yearly') {
      nextEnd.setFullYear(nextEnd.getFullYear() + 1)
    } else {
      nextEnd.setMonth(nextEnd.getMonth() + 1)
    }

    await supabase.from('subscriptions').upsert({
      user_id: userId,
      plan,
      status: 'active',
      paypal_subscription_id: subscriptionId,
      current_period_start: new Date().toISOString(),
      current_period_end: nextEnd.toISOString(),
      updated_at: new Date().toISOString(),
    })

    await supabase.from('payment_records').insert({
      user_id: userId,
      amount,
      currency: 'USD',
      plan,
      status: 'completed',
      paypal_order_id: subscriptionId,
    })

    return new Response(JSON.stringify({ verified: true, status: subData.status }), { status: 200 })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 })
  }
})
