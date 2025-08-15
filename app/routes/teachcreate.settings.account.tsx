import { useState } from 'react';

type Section =
  | 'overview'
  | 'profile'
  | 'security'
  | 'billing'
  | 'notifications'
  | 'privacy'
  | 'connections'
  | 'data'
  | 'danger';

export default function AccountSettings() {
  const [section, setSection] = useState<Section>('overview');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 16 }}>
      {/* Vertical nav */}
      <aside
        className="tc-card"
        style={{ padding: 12, alignSelf: 'start', position: 'sticky', top: 'var(--tc-header-height)' }}
      >
        <div className="tc-muted" style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>
          Account
        </div>
        <nav style={{ display: 'grid', gap: 6, marginTop: 8 }}>
          {[
            { k: 'overview', l: 'Overview' },
            { k: 'profile', l: 'Profile' },
            { k: 'security', l: 'Password & Security' },
            { k: 'billing', l: 'Billing & Payments' },
            { k: 'notifications', l: 'Notifications' },
            { k: 'privacy', l: 'Privacy' },
            { k: 'connections', l: 'Connected Apps' },
            { k: 'data', l: 'Data & Export' },
            { k: 'danger', l: 'Danger Zone' },
          ].map((it) => (
            <button
              key={it.k}
              className="tc-btn ghost"
              style={{
                justifyContent: 'flex-start',
                background: section === it.k ? 'rgba(79,70,229,0.08)' : undefined,
                color: section === it.k ? 'var(--tc-color-primary)' : undefined,
                border: section === it.k ? '1px solid rgba(79,70,229,0.2)' : '1px solid transparent',
              }}
              onClick={() => setSection(it.k as Section)}
            >
              {it.l}
            </button>
          ))}
        </nav>
      </aside>

      {/* Panel */}
      <main className="tc-card" style={{ padding: 16, display: 'grid', gap: 14 }}>
        {section === 'overview' && (
          <>
            <div className="tc-h2" style={{ fontSize: 24 }}>
              Account Overview
            </div>
            <div className="tc-muted">
              Manage profile info, security, billing, notifications, privacy, and data controls.
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: 12 }}>
              {[
                { t: 'Profile', d: 'Name, avatar, bio, socials' },
                { t: 'Security', d: 'Password, 2FA, sessions' },
                { t: 'Billing', d: 'Payment methods, receipts' },
                { t: 'Notifications', d: 'Email preferences' },
              ].map((c) => (
                <div key={c.t} className="tc-card" style={{ padding: 12 }}>
                  <div style={{ fontWeight: 700 }}>{c.t}</div>
                  <div className="tc-muted" style={{ fontSize: 13 }}>
                    {c.d}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {section === 'profile' && <ProfileSection />}
        {section === 'security' && <SecuritySection />}
        {section === 'billing' && <BillingSection />}
        {section === 'notifications' && <NotificationsSection />}
        {section === 'privacy' && <PrivacySection />}
        {section === 'connections' && <ConnectionsSection />}
        {section === 'data' && <DataSection />}
        {section === 'danger' && <DangerSection />}
      </main>
    </div>
  );
}

function ProfileSection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22 }}>
        Profile
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="https://i.pravatar.cc/96?img=14" alt="" style={{ width: 72, height: 72, borderRadius: '50%' }} />
        <button className="tc-btn secondary">Upload Avatar</button>
      </div>
      <input placeholder="Full name" style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }} />
      <input
        placeholder="Email"
        type="email"
        style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
      />
      <textarea
        placeholder="Bio"
        rows={4}
        style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
      />
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="tc-btn ghost">Cancel</button>
        <button className="tc-btn primary">Save Changes</button>
      </div>
    </div>
  );
}

function SecuritySection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22 }}>
        Password & Security
      </div>
      <input
        placeholder="Current password"
        type="password"
        style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
      />
      <input
        placeholder="New password"
        type="password"
        style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
      />
      <input
        placeholder="Confirm new password"
        type="password"
        style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
      />
      <div className="tc-divider" />
      <div style={{ fontWeight: 700 }}>Two-Factor Authentication</div>
      <div className="tc-muted">Add an extra layer of security using one-time codes.</div>
      <button className="tc-btn ghost">Enable 2FA</button>
      <div className="tc-divider" />
      <div style={{ fontWeight: 700 }}>Active Sessions</div>
      <div className="tc-muted" style={{ fontSize: 13 }}>
        Mac • Chrome · Portland · Active now
      </div>
      <button className="tc-btn ghost">Sign out of all sessions</button>
    </div>
  );
}

function BillingSection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22 }}>
        Billing & Payments
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={{ fontWeight: 700 }}>Payment Methods</div>
        <div
          className="tc-card"
          style={{ padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div className="tc-muted">Visa •••• 4242 · Exp 12/26</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="tc-btn ghost">Set Default</button>
            <button className="tc-btn ghost">Remove</button>
          </div>
        </div>
        <button className="tc-btn secondary">
          <span className="i-ph:credit-card-duotone" /> Add Payment Method
        </button>
      </div>
      <div className="tc-divider" />
      <div style={{ fontWeight: 700 }}>Receipts</div>
      <div className="tc-card" style={{ padding: 12 }}>
        <div className="tc-muted" style={{ fontSize: 13 }}>
          No receipts yet.
        </div>
      </div>
    </div>
  );
}

function NotificationsSection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22 }}>
        Notifications
      </div>
      {[
        { l: 'Product updates', on: true },
        { l: 'Order emails', on: true },
        { l: 'Marketing emails', on: false },
      ].map((n) => (
        <div key={n.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{n.l}</span>
          <button className={`tc-btn ${n.on ? 'primary' : 'ghost'}`}>{n.on ? 'On' : 'Off'}</button>
        </div>
      ))}
    </div>
  );
}

function PrivacySection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22 }}>
        Privacy
      </div>
      {['Show profile publicly', 'Show creations publicly', 'Allow messages from followers'].map((l) => (
        <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{l}</span>
          <button className="tc-btn ghost">Edit</button>
        </div>
      ))}
    </div>
  );
}

function ConnectionsSection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22 }}>
        Connected Apps
      </div>
      {[
        { l: 'Google', c: true },
        { l: 'GitHub', c: false },
        { l: 'Stripe', c: true },
      ].map((it) => (
        <div
          key={it.l}
          className="tc-card"
          style={{ padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div style={{ fontWeight: 700 }}>{it.l}</div>
          <button className={`tc-btn ${it.c ? 'ghost' : 'primary'}`}>{it.c ? 'Disconnect' : 'Connect'}</button>
        </div>
      ))}
    </div>
  );
}

function DataSection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22 }}>
        Data & Export
      </div>
      <button className="tc-btn ghost">Download your data (ZIP)</button>
      <button className="tc-btn ghost">Request account data</button>
      <div className="tc-muted" style={{ fontSize: 12 }}>
        We email you a link when your data is ready.
      </div>
    </div>
  );
}

function DangerSection() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div className="tc-h2" style={{ fontSize: 22, color: '#EF4444' }}>
        Danger Zone
      </div>
      <div className="tc-card" style={{ padding: 12, border: '2px solid #FEE2E2' }}>
        <div style={{ fontWeight: 700 }}>Delete Account</div>
        <div className="tc-muted" style={{ fontSize: 13, marginBottom: 8 }}>
          Permanently delete your account and all associated data.
        </div>
        <button className="tc-btn ghost" style={{ color: '#EF4444' }}>
          Delete Account
        </button>
      </div>
    </div>
  );
}
