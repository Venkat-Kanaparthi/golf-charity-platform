import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe/server';
import { supabaseAdmin } from '@/lib/supabase/server';

export async function POST(req: Request) {
  try {
    const { userId, email } = await req.json();

    if (!userId || !email) {
      return new NextResponse('Missing user details', { status: 400 });
    }

    // Bypass for demo environment without real Stripe keys
    if (process.env.STRIPE_SECRET_KEY === 'sk_test_...' || !process.env.STRIPE_SECRET_KEY) {
      console.log('Using mock Stripe checkout bypass for demo.');
      
      // Directly activate the subscription in the database
      await supabaseAdmin
        .from('users')
        .update({ subscription_status: 'active' })
        .eq('id', userId);
      
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
      // If we are on 3001, we want to return back to the same origin, but for now we'll rely on NEXT_PUBLIC_SITE_URL
      // The frontend can also just handle a relative path, but let's just return the siteUrl.
      // Wait, returning a relative URL like /dashboard?success=true is safer.
      return NextResponse.json({ url: '/dashboard?success=true' });
    }

    const { data: userProfile } = await supabaseAdmin
      .from('users')
      .select('stripe_customer_id')
      .eq('id', userId)
      .single();

    let customerId = userProfile?.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({ email });
      customerId = customer.id;
      await supabaseAdmin
        .from('users')
        .update({ stripe_customer_id: customerId })
        .eq('id', userId);
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Golf Charity Monthly Subscription',
              description: 'Compete, play golf, and support charities!',
            },
            unit_amount: 1000, // $10/month
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard?canceled=true`,
      metadata: { userId },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return new NextResponse('Internal Error: ' + error.message, { status: 500 });
  }
}
