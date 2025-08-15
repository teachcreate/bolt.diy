export default function PayoutsMetrics() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="tc-card" style={{ padding: 16 }}>
        <div className="tc-h2" style={{ fontSize: 24, marginBottom: 8 }}>
          Payouts & Metrics
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
          {[
            { k: 'Balance', v: '$482.20' },
            { k: 'Next Payout', v: 'Mar 28' },
            { k: 'Stripe', v: 'Connected' },
            { k: 'Status', v: 'Good' },
          ].map((m) => (
            <div key={m.k} className="tc-card" style={{ padding: 12 }}>
              <div className="tc-muted" style={{ fontSize: 12 }}>
                {m.k}
              </div>
              <div style={{ fontWeight: 800 }}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="tc-card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontWeight: 700 }}>Overview</div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
            {['30d', '90d', 'All'].map((r) => (
              <button key={r} className="tc-pill">
                {r}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 12 }}>
          {[
            { k: 'Sales', v: '124' },
            { k: 'Favorites', v: '389' },
            { k: 'Saves', v: '512' },
            { k: 'Views', v: '12.3k' },
          ].map((m) => (
            <div key={m.k} className="tc-card" style={{ padding: 12 }}>
              <div className="tc-muted" style={{ fontSize: 12 }}>
                {m.k}
              </div>
              <div style={{ fontWeight: 800 }}>{m.v}</div>
            </div>
          ))}
        </div>
        <div className="tc-card" style={{ height: 180, display: 'grid', placeItems: 'center' }}>
          <div className="tc-muted">Line chart placeholder</div>
        </div>
      </div>
      <div className="tc-card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Projects</div>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'auto 1fr repeat(4,auto) auto', gap: 8, alignItems: 'center' }}
        >
          <div className="tc-muted" />
          <div className="tc-muted">Title</div>
          <div className="tc-muted">Sales</div>
          <div className="tc-muted">Favs</div>
          <div className="tc-muted">Saves</div>
          <div className="tc-muted">Views</div>
          <div className="tc-muted" />
          {[1, 2, 3].map((i) => (
            <>
              <img
                key={`img-${i}`}
                src={`https://picsum.photos/seed/${i}/80/60`}
                alt=""
                style={{ width: 80, height: 60, borderRadius: 8, objectFit: 'cover' }}
              />
              <div key={`t-${i}`}>Project {i}</div>
              <div key={`s-${i}`}>12</div>
              <div key={`f-${i}`}>33</div>
              <div key={`sv-${i}`}>41</div>
              <div key={`v-${i}`}>1.2k</div>
              <button key={`a-${i}`} className="tc-btn ghost">
                <span className="i-ph:eye-duotone" /> Analytics
              </button>
            </>
          ))}
        </div>
      </div>
      <div className="tc-card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Payout Info</div>
        <div className="tc-muted" style={{ marginBottom: 8 }}>
          Payouts are processed via Stripe on a weekly basis. Below is your history.
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          {[
            { d: 'Mar 21', a: '$120.00', id: '#2342' },
            { d: 'Mar 14', a: '$96.50', id: '#2331' },
          ].map((p) => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                {p.d} · <span className="tc-muted">{p.id}</span>
              </div>
              <div style={{ fontWeight: 700 }}>{p.a}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <a href="/teachcreate/creator/new" className="tc-btn ghost">
            Upload New Project
          </a>
          <a href="/teachcreate/settings/profile" className="tc-btn ghost">
            Profile Settings
          </a>
        </div>
      </div>
    </div>
  );
}
