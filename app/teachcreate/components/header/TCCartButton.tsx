import { useTCCart } from '~/teachcreate/state/cart';

export function TcCartButton() {
  const { count, openDrawer } = useTCCart();
  return (
    <button
      type="button"
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
      aria-label="Cart"
      onClick={openDrawer}
    >
      <span className="i-ph:shopping-cart-simple-duotone" style={{ fontSize: 22 }} />
      {count > 0 && (
        <span
          style={{
            position: 'absolute',
            top: -6,
            right: -8,
            background: 'var(--tc-color-secondary)',
            color: 'white',
            fontSize: 11,
            borderRadius: 9999,
            padding: '2px 6px',
            fontWeight: 700,
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}
