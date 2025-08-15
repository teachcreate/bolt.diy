export default function NewProject() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
      <div className="tc-card" style={{ padding: 16 }}>
        <div className="tc-h2" style={{ fontSize: 24, marginBottom: 8 }}>
          Submit New Project
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          <input
            placeholder="Title"
            style={{
              padding: 14,
              borderRadius: 12,
              border: '1px solid var(--tc-accent)',
              fontSize: 18,
              fontWeight: 600,
            }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <select style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }} defaultValue="Paid">
              <option>Free</option>
              <option>Paid</option>
            </select>
            <input
              placeholder="Price (0 for Free)"
              style={{ flex: 1, padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['math', 'reading', 'science', 'game', 'tool'].map((t) => (
              <button key={t} className="tc-pill">
                {t}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="tc-btn secondary">Upload Thumbnail</button>
            <button className="tc-btn secondary">Upload Demo</button>
          </div>
          <select style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}>
            <option>Tool</option>
            <option>Game</option>
            <option>Resource</option>
          </select>
          <textarea
            placeholder="Description (rich text soon)"
            rows={8}
            style={{ padding: 12, borderRadius: 12, border: '1px solid var(--tc-accent)' }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="tc-btn ghost">Save Draft</button>
            <button className="tc-btn primary">Publish</button>
          </div>
        </div>
      </div>
      <aside className="tc-card" style={{ padding: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Submission Tips</div>
        <div className="tc-muted">
          Use a clear title, short demo, accurate tags, and good thumbnails to increase conversions.
        </div>
        <div className="tc-divider" style={{ margin: '12px 0' }} />
        <a href="/teachcreate/creator" className="tc-btn ghost" style={{ width: '100%' }}>
          View My Creator Shop
        </a>
        <a href="/teachcreate/creator/payouts" className="tc-btn ghost" style={{ width: '100%' }}>
          Manage Payouts
        </a>
      </aside>
    </div>
  );
}
