import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import Stripe from 'stripe';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature') as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  if (event.type === 'checkout.session.completed') {
    const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
    const userId = session.metadata?.userId;

    if (userId) {
      await supabaseAdmin
        .from('users')
        .update({
          subscription_status: subscription.status, // 'active'
        })
        .eq('id', userId);
    }
  }

  if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') {
    const subscription = event.data.object as Stripe.Subscription;
    await supabaseAdmin
      .from('users')
      .update({
        subscription_status: subscription.status,
      })
      .eq('stripe_customer_id', subscription.customer as string);
  }

  return new NextResponse('OK', { status: 200 });
}
