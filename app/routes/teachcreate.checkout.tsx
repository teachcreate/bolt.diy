import { Link } from '@remix-run/react';
import { useTCCart } from '~/teachcreate/state/cart';

export default function Checkout() {
  const { items, total } = useTCCart();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.6fr', gap: 16 }}>
      <div className="tc-card" style={{ padding: 16 }}>
        <div className="tc-h2" style={{ fontSize: 24, marginBottom: 8 }}>
          Checkout
        </div>
        <div className="tc-muted" style={{ marginBottom: 12 }}>
          Secure checkout via Stripe.
        </div>
        <button
          className="tc-btn primary"
          onClick={async () => {
            const res = await fetch('/api.tc-stripe.create-session', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                items: items.map((it) => ({ id: it.id, title: it.title, price: it.price, qty: it.qty })),
              }),
            });
            const data = (await res.json()) as { url?: string };

            if (data?.url) {
              window.location.href = data.url;
            }
          }}
        >
          Pay with Stripe
        </button>
      </div>
      <aside className="tc-card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Order Summary</div>
        <div className="tc-muted" style={{ marginBottom: 12 }}>
          Total due today
        </div>
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 12 }}>${total.toFixed(2)}</div>
        <Link to="/teachcreate/confirmation" className="tc-btn primary">
          Pay Now
        </Link>
      </aside>
    </div>
  );
}
