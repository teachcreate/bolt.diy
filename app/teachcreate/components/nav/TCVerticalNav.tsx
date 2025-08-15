import { Link, useLocation } from '@remix-run/react';

const sections = [
  {
    label: 'My Toolkit',
    base: '/teachcreate/toolkit',
    items: [
      { label: 'Dashboard', to: '/teachcreate/toolkit' },
      { label: 'Pre-Launch', to: '/teachcreate/toolkit/prelaunch/sample' },
    ],
  },
  {
    label: 'Creator Portal',
    base: '/teachcreate/creator',
    items: [
      { label: 'Dashboard', to: '/teachcreate/creator' },
      { label: 'New Project', to: '/teachcreate/creator/new' },
      { label: 'Public Profile Settings', to: '/teachcreate/creator/profile-settings' },
      { label: 'Payouts & Metrics', to: '/teachcreate/creator/payouts' },
      { label: 'Advanced Settings', to: '/teachcreate/creator/settings' },
      { label: 'Public Profile', to: '/teachcreate/creator/profile/reijo' },
    ],
  },
  { label: 'Unified Tools', base: '/teachcreate/tools', items: [{ label: 'All Tools', to: '/teachcreate/tools' }] },
  {
    label: 'User',
    base: '/teachcreate/settings',
    items: [
      { label: 'Profile Settings', to: '/teachcreate/settings/profile' },
      { label: 'Account Settings', to: '/teachcreate/settings/account' },
    ],
  },
  { label: 'Admin', base: '/teachcreate/admin', items: [{ label: 'Admin Portal', to: '/teachcreate/admin' }] },
];

export function TcVerticalNav() {
  const { pathname } = useLocation();

  const activeSection = sections.find((s) => pathname.startsWith(s.base)) ?? sections[0];

  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="tc-muted" style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>
        {activeSection.label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {activeSection.items.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="tc-btn ghost"
              style={{
                width: '100%',
                justifyContent: 'space-between',
                background: active ? 'rgba(79,70,229,0.08)' : undefined,
                color: active ? 'var(--tc-color-primary)' : undefined,
                border: active ? '1px solid rgba(79,70,229,0.2)' : '1px solid transparent',
              }}
            >
              <span>{item.label}</span>
              {active && <span className="i-ph:dot-outline" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
