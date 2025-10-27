"use client";
import {loadStripe} from '@stripe/stripe-js';
import {useState} from 'react';

export default function PaymentsPage() {
  const [loading, setLoading] = useState(false);
  const checkout = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({amount: 100})});
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      if (data.sessionId && data.publicKey) {
        const stripe = await loadStripe(data.publicKey);
        await stripe?.redirectToCheckout({sessionId: data.sessionId});
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Payments</h1>
      <div className="card p-4 space-y-3">
        <p>Demo Checkout (5% commission)</p>
        <button className="btn btn-primary" onClick={checkout} disabled={loading}>{loading?'Redirecting…':'Pay €100'}</button>
      </div>
    </div>
  );
}

