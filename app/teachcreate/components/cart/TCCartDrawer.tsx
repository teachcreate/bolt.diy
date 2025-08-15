import { Link } from '@remix-run/react';
import { useTCCart } from '~/teachcreate/state/cart';

export function TcCartDrawer() {
  const { items, total, remove, clear, isOpen, closeDrawer } = useTCCart();
  return (
    <div
      aria-hidden={!isOpen}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: isOpen ? 'auto' : 'none',
        zIndex: 50,
      }}
    >
      <div
        onClick={closeDrawer}
        style={{
          position: 'absolute',
          inset: 0,
          background: isOpen ? 'rgba(0,0,0,0.35)' : 'transparent',
          transition: 'background 150ms ease',
        }}
      />
      <aside
        role="dialog"
        aria-modal="true"
        className="tc-card"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          height: '100%',
          width: 380,
          maxWidth: '100vw',
          padding: 16,
          transform: `translateX(${isOpen ? 0 : 420}px)`,
          transition: 'transform 180ms ease',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontWeight: 800 }}>Your Cart</div>
          <button className="tc-btn ghost" onClick={closeDrawer} aria-label="Close">
            <span className="i-ph:x-duotone" />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="tc-muted">Your cart is empty.</div>
        ) : (
          <div style={{ display: 'grid', gap: 10, height: '100%' }}>
            <div style={{ display: 'grid', gap: 10, overflow: 'auto' }}>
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
            </div>
            <div className="tc-divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ fontWeight: 700 }}>Total</div>
              <div style={{ fontWeight: 700 }}>${total.toFixed(2)}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to="/teachcreate/checkout" className="tc-btn primary" onClick={closeDrawer}>
                Checkout
              </Link>
              <Link to="/teachcreate/cart" className="tc-btn ghost" onClick={closeDrawer}>
                View Cart
              </Link>
              <button className="tc-btn ghost" onClick={clear}>
                Clear
              </button>
            </div>
            <div className="tc-muted" style={{ fontSize: 12 }}>
              30-day refund guarantee on eligible purchases
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
