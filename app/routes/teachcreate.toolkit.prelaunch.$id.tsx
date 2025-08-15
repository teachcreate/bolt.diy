import { useParams } from '@remix-run/react';

export default function PreLaunch() {
  const { id } = useParams();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 16 }}>
      <div className="tc-card" style={{ padding: 16 }}>
        <div className="tc-h2" style={{ fontSize: 24, marginBottom: 8 }}>
          Preview: {id}
        </div>
        <div className="tc-muted" style={{ marginBottom: 12 }}>
          Toggle related resources here.
        </div>
        <button className="tc-btn primary">Launch Now</button>
      </div>
      <aside className="tc-card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Reviews & Comments</div>
        <div className="tc-muted">Related/upgraded tools carousel below.</div>
      </aside>
    </div>
  );
}
