import { useMemo, useState } from 'react';
import { TcModal } from '~/teachcreate/components/common/TCModal';

type ToolStatus = 'published' | 'processing' | 'archived' | 'draft';

type CreatorTool = {
  id: string;
  title: string;
  categoryLabel: string;
  status: ToolStatus;
  emoji: string;
  tint: 'green' | 'indigo' | 'purple' | 'rose' | 'slate' | 'amber';
  stats: { sales?: number; rating?: number; revenue?: number };
};

const CREATOR_TOOLS: CreatorTool[] = [
  {
    id: 'math-quiz',
    title: 'Math Quiz Master',
    categoryLabel: 'Mathematics',
    status: 'published',
    emoji: '🧮',
    tint: 'green',
    stats: { sales: 342, rating: 4.9, revenue: 1026 },
  },
  {
    id: 'story-builder',
    title: 'Story Builder Pro',
    categoryLabel: 'Language Arts',
    status: 'processing',
    emoji: '📖',
    tint: 'rose',
    stats: {},
  },
  {
    id: 'science-lab',
    title: 'Virtual Science Lab',
    categoryLabel: 'Science',
    status: 'published',
    emoji: '🔬',
    tint: 'purple',
    stats: { sales: 189, rating: 4.7, revenue: 756 },
  },
  {
    id: 'geometry-helper',
    title: 'Geometry Helper',
    categoryLabel: 'Mathematics',
    status: 'archived',
    emoji: '📐',
    tint: 'slate',
    stats: { sales: 67, rating: 4.2, revenue: 201 },
  },
  {
    id: 'history-timeline',
    title: 'History Timeline',
    categoryLabel: 'Social Studies',
    status: 'draft',
    emoji: '🏛️',
    tint: 'amber',
    stats: {},
  },
  {
    id: 'art-studio',
    title: 'Digital Art Studio',
    categoryLabel: 'Arts & Crafts',
    status: 'published',
    emoji: '🎨',
    tint: 'rose',
    stats: { sales: 156, rating: 4.6, revenue: 468 },
  },
];

type SortKey = 'recent' | 'sales' | 'liked' | 'revenue' | 'rating';

export default function CreatorDashboard() {
  const [statusFilter, setStatusFilter] = useState<ToolStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('recent');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState<string | null>(null);
  const [showVersions, setShowVersions] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let tools = CREATOR_TOOLS.filter((t) => (statusFilter === 'all' ? true : t.status === statusFilter));

    if (q) {
      tools = tools.filter((t) => t.title.toLowerCase().includes(q) || t.categoryLabel.toLowerCase().includes(q));
    }

    switch (sortBy) {
      case 'sales':
        tools = [...tools].sort((a, b) => (b.stats.sales ?? -1) - (a.stats.sales ?? -1));
        break;
      case 'revenue':
        tools = [...tools].sort((a, b) => (b.stats.revenue ?? -1) - (a.stats.revenue ?? -1));
        break;
      case 'rating':
        tools = [...tools].sort((a, b) => (b.stats.rating ?? -1) - (a.stats.rating ?? -1));
        break;
      case 'liked':
        // Placeholder: treat rating as proxy
        tools = [...tools].sort((a, b) => (b.stats.rating ?? -1) - (a.stats.rating ?? -1));
        break;
      case 'recent':
      default:
        // Keep original order as recent
        break;
    }

    return tools;
  }, [statusFilter, query, sortBy]);

  const stats = useMemo(
    () => ({
      earnings: 2847,
      sales: CREATOR_TOOLS.reduce((acc, t) => acc + (t.stats.sales ?? 0), 0),
      views: 8567,
      rating: 4.8,
    }),
    [],
  );

  const bgForTint = (t: CreatorTool['tint']) =>
    t === 'green'
      ? 'linear-gradient(135deg, #10B981, #059669)'
      : t === 'indigo'
        ? 'linear-gradient(135deg, #4F46E5, #3730A3)'
        : t === 'purple'
          ? 'linear-gradient(135deg, #8B5CF6, #7C3AED)'
          : t === 'rose'
            ? 'linear-gradient(135deg, #EC4899, #DB2777)'
            : t === 'amber'
              ? 'linear-gradient(135deg, #F59E0B, #D97706)'
              : 'linear-gradient(135deg, #6B7280, #4B5563)';

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* Header */}
      <section>
        <h1 className="tc-h1" style={{ fontSize: 32 }}>
          Creator Dashboard
        </h1>
        <div className="tc-muted" style={{ fontSize: 16 }}>
          Manage your educational tools and track your success
        </div>
      </section>

      {/* Stats */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        <div className="tc-card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #10B981, #059669)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              💰
            </div>
            <div style={{ color: '#10B981', fontWeight: 700 }}>↗ +12%</div>
          </div>
          <div className="tc-h2" style={{ fontSize: 28 }}>
            ${stats.earnings.toLocaleString()}
          </div>
          <div className="tc-muted" style={{ fontWeight: 600 }}>
            Total Earnings
          </div>
        </div>
        <div className="tc-card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #4F46E5, #3730A3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              📊
            </div>
            <div style={{ color: '#10B981', fontWeight: 700 }}>↗ +8%</div>
          </div>
          <div className="tc-h2" style={{ fontSize: 28 }}>
            {stats.sales.toLocaleString()}
          </div>
          <div className="tc-muted" style={{ fontWeight: 600 }}>
            Total Sales
          </div>
        </div>
        <div className="tc-card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              👁️
            </div>
            <div style={{ color: '#10B981', fontWeight: 700 }}>↗ +15%</div>
          </div>
          <div className="tc-h2" style={{ fontSize: 28 }}>
            {stats.views.toLocaleString()}
          </div>
          <div className="tc-muted" style={{ fontWeight: 600 }}>
            Total Views
          </div>
        </div>
        <div className="tc-card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              ⭐
            </div>
            <div style={{ color: '#10B981', fontWeight: 700 }}>↗ +0.2</div>
          </div>
          <div className="tc-h2" style={{ fontSize: 28 }}>
            {stats.rating.toFixed(1)}
          </div>
          <div className="tc-muted" style={{ fontWeight: 600 }}>
            Avg Rating
          </div>
        </div>
      </section>

      {/* Controls */}
      <section
        className="tc-card"
        style={{
          padding: 16,
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(['all', 'published', 'processing', 'archived', 'draft'] as const).map((s) => (
              <button
                key={s}
                className={`tc-pill ${statusFilter === s ? 'active' : ''}`}
                onClick={() => setStatusFilter(s)}
              >
                {capitalize(s)}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative' }}>
            <span
              className="i-ph:magnifying-glass-duotone"
              style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your tools..."
              style={{
                padding: '10px 12px 10px 36px',
                border: '1px solid var(--tc-accent)',
                borderRadius: 10,
                width: 280,
              }}
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            style={{ padding: 10, border: '1px solid var(--tc-accent)', borderRadius: 10 }}
          >
            <option value="recent">Most Recent</option>
            <option value="sales">Most Sold</option>
            <option value="liked">Most Liked</option>
            <option value="revenue">Highest Revenue</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
        <button className="tc-btn primary" onClick={() => setShowUpload(true)}>
          <span className="i-ph:cloud-arrow-up-duotone" /> Upload New Tool
        </button>
      </section>

      {/* Tools Grid */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {filtered.map((t) => (
          <article key={t.id} className="tc-card" style={{ overflow: 'hidden' }}>
            <div
              style={{
                height: 180,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                color: 'white',
                fontSize: 48,
                background: bgForTint(t.tint),
              }}
            >
              <span>{t.emoji}</span>
              <span
                className="tc-badge"
                style={{
                  position: 'absolute',
                  right: 12,
                  top: 12,
                  background: statusBg(t.status).bg,
                  color: statusBg(t.status).fg,
                }}
              >
                {capitalize(t.status)}
              </span>
            </div>
            <div style={{ padding: 16, display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div className="tc-h2" style={{ fontSize: 18 }}>
                    {t.title}
                  </div>
                  <div className="tc-muted" style={{ fontSize: 13 }}>
                    {t.categoryLabel}
                  </div>
                </div>
                <div style={{ position: 'relative' }}>
                  <button
                    className="tc-btn ghost"
                    onClick={() => setOpenMenuId((v) => (v === t.id ? null : t.id))}
                    aria-haspopup="menu"
                    aria-expanded={openMenuId === t.id}
                  >
                    <span className="i-ph:dots-three-outline-vertical-duotone" />
                  </button>
                  {openMenuId === t.id && (
                    <div
                      className="tc-card"
                      role="menu"
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: 36,
                        padding: 8,
                        display: 'grid',
                        gap: 6,
                        minWidth: 180,
                        zIndex: 5,
                      }}
                    >
                      {t.status === 'published' && (
                        <>
                          <button className="tc-btn ghost" onClick={() => setShowAnalytics(t.id)}>
                            <span className="i-ph:chart-bar-duotone" /> Analytics
                          </button>
                          <button className="tc-btn ghost" onClick={() => alert(`Edit ${t.id}`)}>
                            <span className="i-ph:pencil-simple-line-duotone" /> Edit
                          </button>
                          <button className="tc-btn ghost" onClick={() => setShowVersions(t.id)}>
                            <span className="i-ph:files-duotone" /> Versions
                          </button>
                          <button className="tc-btn ghost" onClick={() => alert(`Archive ${t.id}`)}>
                            <span className="i-ph:archive-box-duotone" /> Archive
                          </button>
                        </>
                      )}
                      {t.status === 'processing' && (
                        <>
                          <button className="tc-btn ghost" onClick={() => alert('Cancel processing')}>
                            <span className="i-ph:x-circle-duotone" /> Cancel
                          </button>
                        </>
                      )}
                      {t.status === 'archived' && (
                        <>
                          <button className="tc-btn ghost" onClick={() => alert('Restore tool')}>
                            <span className="i-ph:arrow-counter-clockwise-duotone" /> Restore
                          </button>
                          <button className="tc-btn ghost" onClick={() => alert('Delete permanently')}>
                            <span className="i-ph:trash-duotone" /> Delete
                          </button>
                        </>
                      )}
                      {t.status === 'draft' && (
                        <>
                          <button className="tc-btn ghost" onClick={() => alert('Continue editing')}>
                            <span className="i-ph:pencil-simple-line-duotone" /> Continue
                          </button>
                          <button className="tc-btn ghost" onClick={() => alert('Publish flow')}>
                            <span className="i-ph:rocket-launch-duotone" /> Publish
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                <div style={{ textAlign: 'center' }}>
                  <div className="tc-h2" style={{ fontSize: 18, color: '#4F46E5' }}>
                    {t.stats.sales ?? '-'}
                  </div>
                  <div className="tc-muted" style={{ fontSize: 11, textTransform: 'uppercase', fontWeight: 700 }}>
                    Sales
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div className="tc-h2" style={{ fontSize: 18, color: '#4F46E5' }}>
                    {t.stats.rating ?? '-'}
                  </div>
                  <div className="tc-muted" style={{ fontSize: 11, textTransform: 'uppercase', fontWeight: 700 }}>
                    Rating
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div className="tc-h2" style={{ fontSize: 18, color: '#4F46E5' }}>
                    {t.stats.revenue ? `$${t.stats.revenue}` : '-'}
                  </div>
                  <div className="tc-muted" style={{ fontSize: 11, textTransform: 'uppercase', fontWeight: 700 }}>
                    Revenue
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {t.status === 'published' && (
                  <>
                    <button className="tc-btn primary" onClick={() => setShowAnalytics(t.id)}>
                      <span className="i-ph:chart-bar-duotone" /> Analytics
                    </button>
                    <button className="tc-btn ghost" onClick={() => alert(`Edit ${t.id}`)}>
                      <span className="i-ph:pencil-simple-line-duotone" /> Edit
                    </button>
                  </>
                )}
                {t.status === 'processing' && (
                  <button className="tc-btn ghost" disabled>
                    <span className="i-ph:hourglass-low-duotone" /> Processing...
                  </button>
                )}
                {t.status === 'archived' && (
                  <button className="tc-btn ghost" onClick={() => alert('Restore tool')}>
                    <span className="i-ph:arrow-counter-clockwise-duotone" /> Restore
                  </button>
                )}
                {t.status === 'draft' && (
                  <button className="tc-btn primary" onClick={() => alert('Continue editing')}>
                    <span className="i-ph:pencil-simple-line-duotone" /> Continue Editing
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Reviews Section */}
      <section className="tc-card" style={{ padding: 20, display: 'grid', gap: 16 }}>
        <div className="tc-h2" style={{ fontSize: 22 }}>
          Recent Reviews
        </div>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{ borderTop: i === 1 ? 'none' : '1px solid var(--tc-accent)', paddingTop: i === 1 ? 0 : 14 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 9999,
                    background: 'linear-gradient(135deg, #4F46E5, #F59E0B)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  {i === 1 ? 'SM' : i === 2 ? 'JD' : 'LW'}
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>
                    {i === 1 ? 'Sarah Mitchell' : i === 2 ? 'James Davis' : 'Lisa Wang'}
                  </div>
                  <div className="tc-muted" style={{ fontSize: 12 }}>
                    {i === 1 ? '2 days ago' : i === 2 ? '5 days ago' : '1 week ago'}
                  </div>
                </div>
              </div>
              <div style={{ color: '#F59E0B' }}>⭐️⭐️⭐️⭐️{i === 2 ? '☆' : '⭐️'}</div>
            </div>
            <div style={{ color: '#374151', marginTop: 8 }}>
              {i === 1
                ? '“Math Quiz Master has been a game-changer for my 4th grade class! The students are so engaged, and I love the detailed analytics.”'
                : i === 2
                  ? '“Great tool overall! The Virtual Science Lab is fantastic for remote learning. Would love to see more chemistry experiments.”'
                  : '“The Digital Art Studio has transformed my art classes! Students can experiment without the mess, and the undo boosts confidence.”'}
            </div>
            {i === 1 && (
              <div
                style={{
                  background: '#F9FAFB',
                  borderLeft: '3px solid var(--tc-color-primary)',
                  borderRadius: 8,
                  padding: 10,
                  marginTop: 10,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: 'var(--tc-color-primary)',
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                >
                  <span className="i-ph:chalkboard-teacher-duotone" /> Creator Response
                </div>
                <div style={{ marginTop: 6 }}>
                  Thank you so much, Sarah! I’m thrilled your students are enjoying the quizzes. The analytics are built
                  to help track progress. 🎉
                </div>
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button className="tc-btn ghost">
                <span className="i-ph:chat-circle-text-duotone" /> Respond
              </button>
              <button className="tc-btn ghost">
                <span className="i-ph:thumbs-up-duotone" /> Helpful
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Upload Modal */}
      <TcModal
        open={showUpload}
        onClose={() => setShowUpload(false)}
        ariaLabel="Upload new tool"
        useHistory
        historyKey="upload"
      >
        <div style={{ display: 'grid' }}>
          <div
            style={{
              padding: '16px 16px 8px',
              borderBottom: '1px solid var(--tc-accent)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div className="tc-h2" style={{ fontSize: 20 }}>
              Upload New Tool
            </div>
            <button className="tc-btn ghost" onClick={() => setShowUpload(false)} aria-label="Close">
              <span className="i-ph:x-duotone" />
            </button>
          </div>
          <div style={{ padding: 16, display: 'grid', gap: 12 }}>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="tc-muted" style={{ fontWeight: 600, fontSize: 13 }}>
                Tool Name
              </span>
              <input
                required
                placeholder="Enter tool name"
                style={{ padding: 10, border: '1px solid var(--tc-accent)', borderRadius: 10 }}
              />
            </label>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="tc-muted" style={{ fontWeight: 600, fontSize: 13 }}>
                Category
              </span>
              <select style={{ padding: 10, border: '1px solid var(--tc-accent)', borderRadius: 10 }}>
                <option value="">Select Category</option>
                <option value="math">Mathematics</option>
                <option value="science">Science</option>
                <option value="language">Language Arts</option>
                <option value="history">Social Studies</option>
                <option value="art">Arts & Crafts</option>
              </select>
            </label>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="tc-muted" style={{ fontWeight: 600, fontSize: 13 }}>
                Description
              </span>
              <textarea
                placeholder="Describe your educational tool..."
                style={{ padding: 10, border: '1px solid var(--tc-accent)', borderRadius: 10, minHeight: 120 }}
              />
            </label>
            <div style={{ display: 'grid', gap: 6 }}>
              <span className="tc-muted" style={{ fontWeight: 600, fontSize: 13 }}>
                Upload Files
              </span>
              <div
                style={{ border: '2px dashed var(--tc-accent)', borderRadius: 12, padding: 20, textAlign: 'center' }}
              >
                <div style={{ fontSize: 32, color: '#6B7280' }}>📁</div>
                <div className="tc-muted">Click to upload or drag and drop</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button className="tc-btn ghost" onClick={() => setShowUpload(false)}>
                Cancel
              </button>
              <button
                className="tc-btn primary"
                onClick={() => {
                  setShowUpload(false);
                  alert('Uploading...');
                }}
              >
                <span className="i-ph:cloud-arrow-up-duotone" /> Upload Tool
              </button>
            </div>
          </div>
        </div>
      </TcModal>

      {/* Analytics Modal */}
      <TcModal
        open={!!showAnalytics}
        onClose={() => setShowAnalytics(null)}
        ariaLabel="Tool analytics"
        useHistory
        historyKey="analytics"
      >
        <div style={{ display: 'grid', gap: 12 }}>
          <div
            style={{
              padding: '16px 16px 8px',
              borderBottom: '1px solid var(--tc-accent)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div className="tc-h2" style={{ fontSize: 20 }}>
              Tool Analytics
            </div>
            <button className="tc-btn ghost" onClick={() => setShowAnalytics(null)} aria-label="Close">
              <span className="i-ph:x-duotone" />
            </button>
          </div>
          <div style={{ padding: 16 }}>
            <div className="tc-card" style={{ padding: 16, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontWeight: 700 }}>Sales Over Time</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['7D', '30D', '90D', '1Y'].map((p) => (
                    <button key={p} className="tc-pill">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div
                style={{
                  height: 200,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #EEF2FF, #F0FDF4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6B7280',
                }}
              >
                📈 Chart placeholder
              </div>
            </div>
            <div className="tc-card" style={{ padding: 16 }}>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>User Engagement</div>
              <div
                style={{
                  height: 160,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #FDF2F8, #EFF6FF)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6B7280',
                }}
              >
                📊 Engagement placeholder
              </div>
            </div>
          </div>
        </div>
      </TcModal>

      {/* Versions Modal */}
      <TcModal
        open={!!showVersions}
        onClose={() => setShowVersions(null)}
        ariaLabel="Version history"
        useHistory
        historyKey="versions"
      >
        <div style={{ display: 'grid' }}>
          <div
            style={{
              padding: '16px 16px 8px',
              borderBottom: '1px solid var(--tc-accent)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div className="tc-h2" style={{ fontSize: 20 }}>
              Version History
            </div>
            <button className="tc-btn ghost" onClick={() => setShowVersions(null)} aria-label="Close">
              <span className="i-ph:x-duotone" />
            </button>
          </div>
          <div style={{ padding: 16, display: 'grid', gap: 10 }}>
            {[
              { v: 'v2.1', title: 'Added new quiz types and improved analytics', date: 'Mar 15, 2024', current: true },
              { v: 'v2.0', title: 'Major UI overhaul and performance improvements', date: 'Feb 28, 2024' },
              { v: 'v1.5', title: 'Bug fixes and stability improvements', date: 'Feb 10, 2024' },
              { v: 'v1.0', title: 'Initial release', date: 'Jan 15, 2024' },
            ].map((it) => (
              <div
                key={it.v}
                className="tc-card"
                style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}
              >
                <span className="tc-badge">{it.v}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{it.title}</div>
                  <div className="tc-muted" style={{ fontSize: 12 }}>
                    {it.date}
                    {it.current ? ' · Current Version' : ''}
                  </div>
                </div>
                {it.current ? (
                  <button className="tc-btn ghost" disabled>
                    Current
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="tc-btn ghost">Revert</button>
                    <button className="tc-btn ghost">Compare</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </TcModal>
    </div>
  );
}

function statusBg(status: ToolStatus): { bg: string; fg: string } {
  switch (status) {
    case 'published':
      return { bg: '#D1FAE5', fg: '#065F46' };
    case 'processing':
      return { bg: '#FEF3C7', fg: '#92400E' };
    case 'archived':
      return { bg: '#F3F4F6', fg: '#374151' };
    case 'draft':
      return { bg: '#DBEAFE', fg: '#1E40AF' };
    default:
      return { bg: '#F3F4F6', fg: '#374151' };
  }
}

function capitalize<T extends string>(s: T): Capitalize<T> {
  return (s.charAt(0).toUpperCase() + s.slice(1)) as Capitalize<T>;
}
