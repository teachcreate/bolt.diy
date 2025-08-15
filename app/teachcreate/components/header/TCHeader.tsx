import { Link } from '@remix-run/react';
import { useState } from 'react';
import { TcCartButton } from './TCCartButton';
import { TcUserMenu } from './TCUserMenu';

export function TcHeader() {
  const [creatorOpen, setCreatorOpen] = useState(false);
  return (
    <header
      className="tc-header"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)', transition: 'box-shadow 150ms ease, padding 150ms ease' }}
    >
      <div className="tc-container" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <Link
            to="/teachcreate"
            style={{
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: 0.2,
              color: 'var(--tc-color-primary)',
              fontFamily: 'Poppins, Inter, system-ui, sans-serif',
            }}
          >
            TeachCreate.io
          </Link>
          <nav style={{ display: 'flex', gap: 14, marginLeft: 24 }}>
            <Link to="/teachcreate" className="tc-btn ghost" style={{ padding: '6px 10px', borderRadius: 8 }}>
              Explore
            </Link>
            <Link to="/teachcreate/toolkit" className="tc-btn ghost" style={{ padding: '6px 10px', borderRadius: 8 }}>
              My Toolkit
            </Link>
            <Link to="/teachcreate/tools" className="tc-btn ghost" style={{ padding: '6px 10px', borderRadius: 8 }}>
              Unified Tools
            </Link>
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => setCreatorOpen(true)}
              onMouseLeave={() => setCreatorOpen(false)}
            >
              <Link to="/teachcreate/creator" className="tc-btn ghost" style={{ padding: '6px 10px', borderRadius: 8 }}>
                Creator Portal
              </Link>
              {creatorOpen && (
                <div
                  className="tc-card"
                  style={{
                    position: 'absolute',
                    top: 36,
                    left: 0,
                    padding: 8,
                    display: 'grid',
                    gap: 6,
                    minWidth: 240,
                    zIndex: 20,
                  }}
                >
                  <Link to="/teachcreate/creator" className="tc-btn ghost">
                    Dashboard
                  </Link>
                  <Link to="/teachcreate/creator/new" className="tc-btn ghost">
                    Submit New Project
                  </Link>
                  <Link to="/teachcreate/creator/settings" className="tc-btn ghost">
                    Advanced Settings
                  </Link>
                  <Link to="/teachcreate/creator/payouts" className="tc-btn ghost">
                    Payouts & Metrics
                  </Link>
                  <Link to="/teachcreate/creator/profile/reijo" className="tc-btn ghost">
                    Public Profile
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <TcCartButton />
        <TcUserMenu />
        </div>
      </div>
    </header>
  );
}
