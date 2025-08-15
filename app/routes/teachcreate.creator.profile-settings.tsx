export default function CreatorPublicProfileSettings() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
      <div className="tc-card" style={{ padding: 16 }}>
        <div className="tc-h2" style={{ fontSize: 24, marginBottom: 8 }}>
          Public Profile Settings
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          {/* Profile info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #F59E0B, #EF4444)',
              }}
            />
            <button className="tc-btn secondary">Upload Avatar</button>
          </div>
          <input
            placeholder="Store name"
            style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
          />
          <textarea
            placeholder="Bio"
            rows={4}
            style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input
              placeholder="Twitter/X"
              style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
            />
            <input
              placeholder="Instagram"
              style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
            />
            <input
              placeholder="Website"
              style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
            />
            <input
              placeholder="YouTube"
              style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
            />
          </div>

          {/* Pinned creations */}
          <div>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Pinned Creations (max 5)</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="tc-card"
                  style={{
                    height: 72,
                    background: 'var(--tc-accent)',
                    border: '2px dashed var(--tc-accent)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 12,
                    color: '#6B7280',
                  }}
                >
                  Drag item
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="tc-btn ghost">Preview Mode</button>
            <button className="tc-btn primary">Save Changes</button>
          </div>
        </div>
      </div>
      <aside className="tc-card" style={{ padding: 12 }}>
        {/* Follower stats */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
          <div>
            <div className="tc-muted" style={{ fontSize: 12 }}>
              Followers
            </div>
            <div style={{ fontWeight: 800 }}>1,204</div>
          </div>
          <div>
            <div className="tc-muted" style={{ fontSize: 12 }}>
              Following
            </div>
            <div style={{ fontWeight: 800 }}>87</div>
          </div>
        </div>
        {/* Persistent access links */}
        <a href="/teachcreate/creator" className="tc-btn ghost" style={{ width: '100%' }}>
          Edit Creator Shop
        </a>
        <a href="/teachcreate/creator/payouts" className="tc-btn ghost" style={{ width: '100%', marginTop: 8 }}>
          Manage Payouts & Metrics
        </a>
      </aside>
    </div>
  );
}
