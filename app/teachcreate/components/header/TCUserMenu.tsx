import { useNavigate, Link } from '@remix-run/react';
import { useState } from 'react';

export function TcUserMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      {/* Clicking avatar goes to Account Settings */}
      <button
        type="button"
        className="tc-btn ghost"
        aria-label="Account settings"
        title="Account settings"
        onClick={() => navigate('/teachcreate/settings/account')}
      >
        <span className="i-ph:user-circle-duotone" style={{ fontSize: 22 }} />
      </button>

      {open && (
        <div
          role="menu"
          className="tc-card"
          style={{
            position: 'absolute',
            right: 0,
            top: 40,
            width: 220,
            padding: 8,
            display: 'grid',
            gap: 6,
            zIndex: 20,
          }}
        >
          <Link to="/teachcreate/settings/account" className="tc-btn ghost" style={{ width: '100%' }}>
            Account Settings
          </Link>
          <Link to="/teachcreate/admin" className="tc-btn ghost" style={{ width: '100%' }}>
            Admin Portal
          </Link>
          <button className="tc-btn ghost" style={{ width: '100%' }}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
