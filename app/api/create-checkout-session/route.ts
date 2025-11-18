import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { CreateCheckoutResponse } from '@/lib/types';

// TODO: Add your Stripe secret key to environment variables
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-04-10',
});

// TODO: Set your actual Stripe price ID for the subscription/product
const STRIPE_PRICE_ID = process.env.STRIPE_PRICE_ID || 'price_placeholder';

export async function POST(request: NextRequest): Promise<NextResponse<CreateCheckoutResponse>> {
  try {
    // Get return URL from request or use default
    const body = await request.json().catch(() => ({}));
    const returnUrl = body.returnUrl || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    // TODO: Get user session for customer association
    // const session = await getOrCreateSession();

    // Validate Stripe configuration
    if (!process.env.STRIPE_SECRET_KEY) {
      console.warn('STRIPE_SECRET_KEY not configured');
      // Return a mock URL for development
      return NextResponse.json({
        success: true,
        url: `${returnUrl}/success?session_id=mock_session`,
      });
    }

    // Create Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'subscription', // Use 'payment' for one-time purchases
      payment_method_types: ['card'],
      line_items: [
        {
          price: STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],
      success_url: `${returnUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${returnUrl}?canceled=true`,
      // TODO: Associate with user
      // customer_email: session.email,
      // metadata: {
      //   userId: session.id,
      // },
    });

    if (!checkoutSession.url) {
      throw new Error('Failed to create checkout session URL');
    }

    return NextResponse.json({
      success: true,
      url: checkoutSession.url,
    });
  } catch (error) {
    console.error('Checkout session error:', error);

    // Handle Stripe-specific errors
    if (error instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        {
          success: false,
          error: `Stripe error: ${error.message}`,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create checkout session',
      },
      { status: 500 }
    );
  }
}
