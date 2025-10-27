import {NextResponse} from 'next/server';
import Stripe from 'stripe';
import {recordPayment} from '@/lib/sheets';

export async function POST(req: Request) {
  const body = await req.json();
  const amount = Math.max(100, Number(body.amount || 0));
  const commission = Math.round(amount * 0.05);
  const total = amount + commission;

  const secret = process.env.STRIPE_SECRET_KEY;
  const publicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  if (!secret || !publicKey) {
    // Fallback: pretend to create a checkout URL
    await recordPayment({id: Date.now().toString(), amount, commission, total, date: new Date().toISOString()});
    return NextResponse.json({url: `https://example.com/checkout/success?amount=${total}`});
  }

  const stripe = new Stripe(secret, {apiVersion: '2024-06-20'});
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {price_data: {currency: 'eur', product_data: {name: 'Lavoretti job payment'}, unit_amount: amount*100}, quantity: 1},
      {price_data: {currency: 'eur', product_data: {name: 'Platform commission (5%)'}, unit_amount: commission*100}, quantity: 1}
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/cancel`
  });
  return NextResponse.json({sessionId: session.id, publicKey});
}

