import { Link } from '@remix-run/react';

export default function Confirmation() {
  return (
    <div className="tc-card" style={{ padding: 16, textAlign: 'center' }}>
      <div className="tc-h2" style={{ fontSize: 24, marginBottom: 8 }}>
        Success!
      </div>
      <div className="tc-muted" style={{ marginBottom: 12 }}>
        Your purchase is confirmed. Launch your tools below.
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <Link to="/teachcreate/toolkit" className="tc-btn primary">
          Go to My Toolkit
        </Link>
        <Link to="/teachcreate" className="tc-btn secondary">
          Explore More
        </Link>
      </div>
    </div>
  );
}
