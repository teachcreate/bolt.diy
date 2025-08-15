import { useState } from 'react';

type Section =
  | 'dashboard'
  | 'users'
  | 'content'
  | 'financial'
  | 'applications'
  | 'communications'
  | 'settings'
  | 'analytics'
  | 'logs';

export default function AdminPortal() {
  const [section, setSection] = useState<Section>('dashboard');

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: 16,
        minHeight: 'calc(100vh - var(--tc-header-height) - 40px)',
      }}
    >
      {/* Sidebar */}
      <aside
        className="tc-card"
        style={{
          padding: 16,
          position: 'sticky',
          top: 'var(--tc-header-height)',
          alignSelf: 'start',
          height: 'fit-content',
        }}
      >
        <div className="tc-muted" style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>
          Management
        </div>
        <nav style={{ display: 'grid', gap: 6, marginBottom: 12, marginTop: 8 }}>
          {[
            { k: 'dashboard', label: 'Dashboard', icon: 'i-ph:rows-duotone' },
            { k: 'users', label: 'User Management', icon: 'i-ph:users-three-duotone' },
            { k: 'content', label: 'Content Moderation', icon: 'i-ph:warning-circle-duotone' },
            { k: 'financial', label: 'Financial Reports', icon: 'i-ph:currency-dollar-duotone' },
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
              <span className={it.icon} /> {it.label}
            </button>
          ))}
        </nav>
        <div className="tc-muted" style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase' }}>
          Operations
        </div>
        <nav style={{ display: 'grid', gap: 6, marginTop: 8 }}>
          {[
            { k: 'applications', label: 'Applications', icon: 'i-ph:clipboard-text-duotone' },
            { k: 'communications', label: 'Communications', icon: 'i-ph:megaphone-duotone' },
            { k: 'settings', label: 'System Settings', icon: 'i-ph:gear-six-duotone' },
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
              <span className={it.icon} /> {it.label}
            </button>
          ))}
        </nav>
        <div className="tc-muted" style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase', marginTop: 12 }}>
          Tools
        </div>
        <nav style={{ display: 'grid', gap: 6, marginTop: 8 }}>
          {[
            { k: 'analytics', label: 'Analytics', icon: 'i-ph:chart-line-up-duotone' },
            { k: 'logs', label: 'System Logs', icon: 'i-ph:scroll-duotone' },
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
              <span className={it.icon} /> {it.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main style={{ display: 'grid', gap: 16 }}>
        {section === 'dashboard' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {[
                { title: 'Total Sales', icon: '💰', value: '$127,543', change: '+12.5%', positive: true },
                { title: 'Active Teachers', icon: '👨‍🏫', value: '2,847', change: '+8.3%', positive: true },
                { title: 'Monthly Revenue', icon: '📈', value: '$43,291', change: '+15.7%', positive: true },
                { title: 'Pending Reviews', icon: '⏳', value: '47', change: '+3', positive: false },
              ].map((c) => (
                <div key={c.title} className="tc-card" style={{ padding: 16 }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}
                  >
                    <div
                      className="tc-muted"
                      style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}
                    >
                      {c.title}
                    </div>
                    <div style={{ background: '#F3F4F6', padding: 8, borderRadius: 12 }}>{c.icon}</div>
                  </div>
                  <div className="tc-h2" style={{ fontSize: 28 }}>
                    {c.value}
                  </div>
                  <div style={{ fontWeight: 700, color: c.positive ? '#10B981' : '#EF4444' }}>
                    {c.positive ? '↗️' : '↘️'} {c.change}
                  </div>
                </div>
              ))}
            </div>
            <div className="tc-card" style={{ padding: 16 }}>
              <div className="tc-h2" style={{ fontSize: 18, marginBottom: 8 }}>
                Recent Activity
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                {[
                  { t: 'New teacher application submitted', m: 'Sarah Johnson • Elementary Math • 2 minutes ago' },
                  { t: 'Content flagged for review', m: '"Advanced Algebra Worksheets" • 3 reports • 15 minutes ago' },
                  { t: 'Large purchase detected', m: '$247.50 purchase by Lincoln Elementary • 1 hour ago' },
                ].map((a, i) => (
                  <div key={i} className="tc-card" style={{ padding: 12, border: '2px solid var(--tc-accent)' }}>
                    <div style={{ fontWeight: 700 }}>{a.t}</div>
                    <div className="tc-muted" style={{ fontSize: 13 }}>
                      {a.m}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="tc-card" style={{ padding: 16 }}>
              <div className="tc-h2" style={{ fontSize: 18, marginBottom: 8 }}>
                Revenue Trends
              </div>
              <div
                style={{
                  height: 260,
                  borderRadius: 12,
                  background: '#F9FAFB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6B7280',
                }}
              >
                📊 Revenue Chart Placeholder
              </div>
            </div>
          </>
        )}

        {section === 'users' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div className="tc-h2" style={{ fontSize: 22 }}>
                User Management
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="tc-btn primary">
                  <span className="i-ph:user-plus-duotone" /> Add User
                </button>
                <button className="tc-btn secondary">
                  <span className="i-ph:export-duotone" /> Export Users
                </button>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F9FAFB' }}>
                    {['User', 'Role', 'Status', 'Joined', 'Last Active', 'Actions'].map((h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: 'left',
                          padding: 12,
                          borderBottom: '2px solid var(--tc-accent)',
                          fontSize: 12,
                          textTransform: 'uppercase',
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      initials: 'SJ',
                      name: 'Sarah Johnson',
                      email: 'sarah.johnson@email.com',
                      role: 'Teacher',
                      status: 'Active',
                      joined: 'Mar 15, 2024',
                      last: '2 hours ago',
                    },
                    {
                      initials: 'MR',
                      name: 'Michael Rodriguez',
                      email: 'm.rodriguez@school.edu',
                      role: 'Teacher',
                      status: 'Pending',
                      joined: 'Mar 18, 2024',
                      last: '1 day ago',
                    },
                    {
                      initials: 'LC',
                      name: 'Lisa Chen',
                      email: 'lisa.chen@district.org',
                      role: 'Admin',
                      status: 'Active',
                      joined: 'Jan 10, 2024',
                      last: '30 minutes ago',
                    },
                  ].map((u, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #F3F4F6' }}>
                      <td style={{ padding: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div
                            style={{
                              width: 40,
                              height: 40,
                              borderRadius: '50%',
                              background: 'linear-gradient(135deg, #4F46E5, #F59E0B)',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 700,
                            }}
                          >
                            {u.initials}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700 }}>{u.name}</div>
                            <div className="tc-muted" style={{ fontSize: 12 }}>
                              {u.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: 12 }}>
                        <span className="tc-badge">{u.role}</span>
                      </td>
                      <td style={{ padding: 12 }}>
                        <span
                          className="tc-badge"
                          style={{
                            background:
                              u.status === 'Active' ? '#D1FAE5' : u.status === 'Pending' ? '#FEF3C7' : '#FEE2E2',
                            color: u.status === 'Active' ? '#065F46' : u.status === 'Pending' ? '#92400E' : '#991B1B',
                          }}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td style={{ padding: 12 }}>{u.joined}</td>
                      <td style={{ padding: 12 }}>{u.last}</td>
                      <td style={{ padding: 12 }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="tc-btn ghost">View</button>
                          <button className="tc-btn ghost">Edit</button>
                          <button className="tc-btn ghost">Suspend</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === 'content' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div className="tc-h2" style={{ fontSize: 22, marginBottom: 8 }}>
              Content Moderation
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {[
                {
                  t: '🚨 "Advanced Chemistry Lab Experiments"',
                  m: 'Flagged for safety concerns • 5 reports • Uploaded by Dr. Amanda Foster',
                },
                {
                  t: '⚠️ "Elementary Math Worksheets Pack"',
                  m: 'Copyright claim • 2 reports • Uploaded by Jennifer Martinez',
                },
                {
                  t: '📝 "Creative Writing Prompts Collection"',
                  m: 'Quality review needed • Auto-flagged • Uploaded by Robert Kim',
                },
              ].map((it, i) => (
                <div
                  key={i}
                  className="tc-card"
                  style={{
                    padding: 12,
                    border: '2px solid var(--tc-accent)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{it.t}</div>
                    <div className="tc-muted" style={{ fontSize: 13 }}>
                      {it.m}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="tc-btn primary">Review</button>
                    <button className="tc-btn secondary">Moderate</button>
                    <button className="tc-btn ghost">Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'financial' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div className="tc-h2" style={{ fontSize: 22, marginBottom: 8 }}>
              Financial Reports
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {[
                { title: 'Total Revenue', value: '$127,543' },
                { title: 'Platform Fees', value: '$19,131' },
                { title: 'Pending Payouts', value: '$43,291' },
                { title: 'Refunds Issued', value: '$2,847' },
              ].map((c) => (
                <div key={c.title} className="tc-card" style={{ padding: 16 }}>
                  <div className="tc-muted" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {c.title}
                  </div>
                  <div className="tc-h2" style={{ fontSize: 28 }}>
                    {c.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="tc-card" style={{ padding: 16, marginTop: 12 }}>
              <div className="tc-h2" style={{ fontSize: 18, marginBottom: 8 }}>
                Revenue Breakdown
              </div>
              <div
                style={{
                  height: 260,
                  borderRadius: 12,
                  background: '#F9FAFB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6B7280',
                }}
              >
                📊 Financial Charts Placeholder
              </div>
            </div>
          </div>
        )}

        {section === 'applications' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div className="tc-h2" style={{ fontSize: 22, marginBottom: 8 }}>
              Teacher Applications
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {[
                { t: '📚 Sarah Johnson - Elementary Math Specialist', m: 'M.Ed • 8 years • 15 sample resources' },
                { t: '🔬 Dr. Michael Rodriguez - High School Science', m: 'Ph.D • 12 years • 23 sample resources' },
                { t: '🎨 Jennifer Martinez - Art & Creative Writing', m: 'B.A • 5 years • 31 sample resources' },
              ].map((it, i) => (
                <div
                  key={i}
                  className="tc-card"
                  style={{
                    padding: 12,
                    border: '2px solid var(--tc-accent)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{it.t}</div>
                    <div className="tc-muted" style={{ fontSize: 13 }}>
                      {it.m}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="tc-btn primary">Review</button>
                    <button className="tc-btn secondary">Approve</button>
                    <button className="tc-btn ghost">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'communications' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div className="tc-h2" style={{ fontSize: 22, marginBottom: 8 }}>
              Communications
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>Recipient</div>
                  <select
                    style={{
                      width: '100%',
                      padding: 10,
                      border: '2px solid var(--tc-accent)',
                      borderRadius: 10,
                      marginBottom: 8,
                    }}
                  >
                    <option>Select user or group…</option>
                    <option>All Teachers</option>
                    <option>All Students</option>
                    <option>Premium Members</option>
                    <option>New Users (Last 30 days)</option>
                  </select>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>Subject</div>
                  <input
                    placeholder="Message subject…"
                    style={{ width: '100%', padding: 10, border: '2px solid var(--tc-accent)', borderRadius: 10 }}
                  />
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>Template</div>
                  <select
                    style={{
                      width: '100%',
                      padding: 10,
                      border: '2px solid var(--tc-accent)',
                      borderRadius: 10,
                      marginBottom: 8,
                    }}
                  >
                    <option>Select template…</option>
                    <option>Welcome Message</option>
                    <option>Account Verification</option>
                    <option>Policy Update</option>
                    <option>Feature Announcement</option>
                  </select>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>Priority</div>
                  <select
                    style={{ width: '100%', padding: 10, border: '2px solid var(--tc-accent)', borderRadius: 10 }}
                  >
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>Message</div>
              <textarea
                placeholder="Type your message here…"
                style={{
                  width: '100%',
                  minHeight: 120,
                  padding: 10,
                  border: '2px solid var(--tc-accent)',
                  borderRadius: 10,
                }}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="tc-btn primary">
                  <span className="i-ph:paper-plane-right-duotone" /> Send
                </button>
                <button className="tc-btn ghost">
                  <span className="i-ph:floppy-disk-back-duotone" /> Save Draft
                </button>
                <button className="tc-btn secondary">
                  <span className="i-ph:eye-duotone" /> Preview
                </button>
              </div>
            </div>
          </div>
        )}

        {section === 'settings' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div className="tc-h2" style={{ fontSize: 22, marginBottom: 8 }}>
              System Settings
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>General Settings</div>
                <label style={{ display: 'grid', gap: 6, marginBottom: 8 }}>
                  <span className="tc-muted" style={{ fontWeight: 600 }}>
                    Platform Name
                  </span>
                  <input
                    defaultValue="TeachCreate.io"
                    style={{ padding: 10, border: '2px solid var(--tc-accent)', borderRadius: 10 }}
                  />
                </label>
                <label style={{ display: 'grid', gap: 6, marginBottom: 8 }}>
                  <span className="tc-muted" style={{ fontWeight: 600 }}>
                    Support Email
                  </span>
                  <input
                    type="email"
                    defaultValue="support@teachcreate.io"
                    style={{ padding: 10, border: '2px solid var(--tc-accent)', borderRadius: 10 }}
                  />
                </label>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="tc-muted" style={{ fontWeight: 600 }}>
                    Platform Fee (%)
                  </span>
                  <input
                    type="number"
                    defaultValue={15}
                    min={0}
                    max={50}
                    style={{ padding: 10, border: '2px solid var(--tc-accent)', borderRadius: 10 }}
                  />
                </label>
              </div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Feature Toggles</div>
                {[
                  { l: 'New User Registration', on: true },
                  { l: 'Content Auto-Approval', on: false },
                  { l: 'Teacher Applications', on: true },
                  { l: 'Maintenance Mode', on: false },
                ].map((f) => (
                  <div
                    key={f.l}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: 12,
                      background: '#F9FAFB',
                      borderRadius: 10,
                      marginBottom: 8,
                    }}
                  >
                    <span>{f.l}</span>
                    <button className={`tc-btn ${f.on ? 'primary' : 'ghost'}`}>{f.on ? 'Enabled' : 'Disabled'}</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {section === 'analytics' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div className="tc-h2" style={{ fontSize: 22, marginBottom: 8 }}>
              Analytics
            </div>
            <div
              style={{
                height: 260,
                borderRadius: 12,
                background: '#F9FAFB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6B7280',
              }}
            >
              📈 Analytics Placeholder
            </div>
          </div>
        )}

        {section === 'logs' && (
          <div className="tc-card" style={{ padding: 16 }}>
            <div className="tc-h2" style={{ fontSize: 22, marginBottom: 8 }}>
              System Logs
            </div>
            <div
              style={{
                height: 260,
                borderRadius: 12,
                background: '#F9FAFB',
                display: 'grid',
                placeItems: 'center',
                color: '#6B7280',
              }}
            >
              📋 Logs Placeholder
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
