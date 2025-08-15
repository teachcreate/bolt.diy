import { useTCCart } from '~/teachcreate/state/cart';

export default function CartPage() {
  const { items, remove, total, clear } = useTCCart();
  return (
    <div className="tc-card" style={{ padding: 16 }}>
      <div className="tc-h2" style={{ fontSize: 24, marginBottom: 8 }}>
        Cart
      </div>
      {items.length === 0 ? (
        <div className="tc-muted">Your cart is empty.</div>
      ) : (
        <div style={{ display: 'grid', gap: 10 }}>
          {items.map((it) => (
            <div
              key={it.id}
              style={{ display: 'grid', gridTemplateColumns: '64px 1fr auto', alignItems: 'center', gap: 10 }}
            >
              <img src={it.image} alt="" style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 8 }} />
              <div>
                <div style={{ fontWeight: 600 }}>{it.title}</div>
                <div className="tc-muted">
                  Qty {it.qty} · ${it.price}
                </div>
              </div>
              <button className="tc-btn ghost" onClick={() => remove(it.id)}>
                Remove
              </button>
            </div>
          ))}
          <div className="tc-divider" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 700 }}>Total</div>
            <div style={{ fontWeight: 700 }}>${total.toFixed(2)}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <a href="/teachcreate/checkout" className="tc-btn primary">
              Checkout
            </a>
            <button className="tc-btn ghost" onClick={clear}>
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
