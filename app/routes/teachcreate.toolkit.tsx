import { useMemo, useState } from 'react';

type Category = 'math' | 'science' | 'reading' | 'art';
type GradeBand = 'k-2' | '3-5' | '6-8';

type MyTool = {
  id: string;
  title: string;
  creator: string;
  rating: number;
  description: string;
  category: Category;
  grade: GradeBand;
  lastUsedLabel?: string;
  icon: string; // emoji for thumbnail center
};

const MY_TOOLS: MyTool[] = [
  {
    id: 'math-quiz',
    title: 'Math Quiz Master',
    creator: 'TeachMath Pro',
    rating: 4.9,
    description: 'Interactive daily math challenges for grades 3-5 with real-time analytics and progress tracking.',
    category: 'math',
    grade: '3-5',
    lastUsedLabel: '2 hours ago',
    icon: '🧮',
  },
  {
    id: 'story-builder',
    title: 'Story Builder',
    creator: 'Creative Learning',
    rating: 4.7,
    description: 'Guided prompts, character builders, and plot templates to help students craft engaging stories.',
    category: 'reading',
    grade: 'k-2',
    lastUsedLabel: 'Yesterday',
    icon: '📖',
  },
  {
    id: 'science-lab',
    title: 'Virtual Science Lab',
    creator: 'ScienceEd',
    rating: 4.8,
    description: 'Conduct safe virtual experiments with realistic simulations and detailed lab reports.',
    category: 'science',
    grade: '6-8',
    lastUsedLabel: '3 days ago',
    icon: '🔬',
  },
  {
    id: 'art-studio',
    title: 'Digital Art Studio',
    creator: 'ArtEd Tools',
    rating: 4.6,
    description: 'Create digital masterpieces with kid-friendly tools, templates, and guided art lessons.',
    category: 'art',
    grade: 'k-2',
    lastUsedLabel: '1 week ago',
    icon: '🎨',
  },
  {
    id: 'data-detective',
    title: 'Data Detective',
    creator: 'MathViz',
    rating: 4.5,
    description: 'Teach data analysis and graphing through interactive mysteries and real-world scenarios.',
    category: 'math',
    grade: '6-8',
    icon: '📊',
  },
  {
    id: 'word-games',
    title: 'Word Games Collection',
    creator: 'Vocabulary Plus',
    rating: 4.4,
    description: 'Build vocabulary and spelling skills through engaging word puzzles and interactive games.',
    category: 'reading',
    grade: '3-5',
    icon: '🔤',
  },
];

type TabKey = 'saved' | 'favorited' | 'purchased';

export default function ToolkitDashboard() {
  const [query, setQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TabKey>('saved');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['story-builder']));
  const [purchased] = useState<Set<string>>(new Set(['math-quiz']));

  const toolsForTab = useMemo(() => {
    const base = MY_TOOLS.filter((t) => {
      if (activeTab === 'favorited') {
        return favorites.has(t.id);
      }

      if (activeTab === 'purchased') {
        return purchased.has(t.id);
      }

      return true;
    });
    return base;
  }, [activeTab, favorites, purchased]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return toolsForTab.filter((t) => {
      const matchQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.creator.toLowerCase().includes(q);
      const matchFilter = (() => {
        if (activeFilter === 'all') {
          return true;
        }

        if (activeFilter.startsWith('grade-')) {
          const gb = activeFilter.replace('grade-', '') as GradeBand;
          return t.grade === gb;
        }

        return t.category === (activeFilter as Category);
      })();

      return matchQuery && matchFilter;
    });
  }, [toolsForTab, query, activeFilter]);

  const counts = useMemo(
    () => ({
      saved: MY_TOOLS.length,
      favorited: MY_TOOLS.filter((t) => favorites.has(t.id)).length,
      purchased: MY_TOOLS.filter((t) => purchased.has(t.id)).length,
    }),
    [favorites, purchased],
  );

  const recent = useMemo(() => MY_TOOLS.slice(0, 5), []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  const handleShare = async (tool: MyTool) => {
    const text = `Check out ${tool.title} on TeachCreate.io`;
    const url = `/teachcreate/tool/${tool.id}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: tool.title, text, url });
      } else {
        await navigator.clipboard.writeText(new URL(url, location.origin).toString());
      }
    } catch {}
  };

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* Page Header */}
      <section style={{ display: 'grid', gap: 8 }}>
        <h1 className="tc-h1" style={{ fontSize: 32 }}>
          My Toolkit
        </h1>
        <div className="tc-muted" style={{ fontSize: 16 }}>
          Manage and organize your educational tools
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
          <div className="tc-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="i-ph:books-duotone" /> {MY_TOOLS.length} Tools
          </div>
          <div className="tc-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="i-ph:star-duotone" /> {counts.favorited} Favorites
          </div>
          <div className="tc-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="i-ph:shopping-cart-simple-duotone" /> {counts.purchased} Purchased
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="tc-card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10, flexWrap: 'wrap' }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your tools..."
            style={{
              flex: 1,
              minWidth: 240,
              padding: '10px 12px',
              borderRadius: 12,
              border: '2px solid var(--tc-accent)',
            }}
          />
          <button className="tc-btn primary">
            <span className="i-ph:magnifying-glass-duotone" /> Search
          </button>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { key: 'all', label: 'All Tools' },
            { key: 'math', label: 'Math' },
            { key: 'science', label: 'Science' },
            { key: 'reading', label: 'Reading' },
            { key: 'art', label: 'Art' },
            { key: 'grade-k-2', label: 'K-2' },
            { key: 'grade-3-5', label: '3-5' },
            { key: 'grade-6-8', label: '6-8' },
          ].map((f) => {
            const norm = f.key
              .replace('grade-k-2', 'grade-k-2')
              .replace('grade-3-5', 'grade-3-5')
              .replace('grade-6-8', 'grade-6-8');
            const active = activeFilter === norm;

            return (
              <button key={f.key} className={`tc-pill ${active ? 'active' : ''}`} onClick={() => setActiveFilter(norm)}>
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Recently Used */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div className="tc-h2" style={{ fontSize: 22 }}>
            Recently Used
          </div>
          <a href="#" className="tc-btn ghost" style={{ padding: '6px 8px' }}>
            View All →
          </a>
        </div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
          {recent.map((t) => (
            <button key={t.id} className="tc-card" style={{ minWidth: 200, padding: 12, textAlign: 'left' }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #4F46E5, #F59E0B)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  marginBottom: 8,
                }}
              >
                <span>{t.icon}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{t.title}</div>
              <div className="tc-muted" style={{ fontSize: 12 }}>
                {t.lastUsedLabel ?? 'Recently'}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <section className="tc-card" style={{ padding: 8, display: 'flex', gap: 6 }}>
        {(
          [
            { key: 'saved', icon: 'i-ph:floppy-disk-duotone', label: 'Saved', count: counts.saved },
            { key: 'favorited', icon: 'i-ph:star-duotone', label: 'Favorited', count: counts.favorited },
            {
              key: 'purchased',
              icon: 'i-ph:shopping-cart-simple-duotone',
              label: 'Purchased',
              count: counts.purchased,
            },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            className={`tc-btn ${activeTab === t.key ? 'primary' : 'ghost'}`}
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => setActiveTab(t.key)}
          >
            <span className={t.icon} /> {t.label}
            <span className="tc-badge" style={{ marginLeft: 8 }}>
              {t.count}
            </span>
          </button>
        ))}
      </section>

      {/* Tools Grid */}
      {filtered.length === 0 ? (
        <div className="tc-card" style={{ padding: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 32, opacity: 0.6, marginBottom: 8 }}>⭐</div>
          <div className="tc-h2" style={{ fontSize: 18, marginBottom: 6 }}>
            No tools found
          </div>
          <div className="tc-muted">Try adjusting your search or filters.</div>
        </div>
      ) : (
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 16,
          }}
        >
          {filtered.map((t) => (
            <article
              key={t.id}
              className="tc-card"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div
                style={{
                  height: 160,
                  position: 'relative',
                  background:
                    t.category === 'math'
                      ? 'linear-gradient(135deg, #10B981, #059669)'
                      : t.category === 'science'
                        ? 'linear-gradient(135deg, #8B5CF6, #7C3AED)'
                        : t.category === 'reading'
                          ? 'linear-gradient(135deg, #EF4444, #DC2626)'
                          : 'linear-gradient(135deg, #F59E0B, #D97706)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 48,
                }}
              >
                <span>{t.icon}</span>
                {activeTab === 'purchased' || purchased.has(t.id) ? (
                  <span className="tc-badge" style={{ position: 'absolute', top: 10, right: 10 }}>
                    Purchased
                  </span>
                ) : null}
              </div>
              <div style={{ padding: 14, display: 'grid', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div className="tc-h2" style={{ fontSize: 18 }}>
                      {t.title}
                    </div>
                    <div className="tc-muted" style={{ fontSize: 13 }}>
                      by {t.creator}
                    </div>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#F59E0B', fontSize: 13 }}>
                    <span className="i-ph:star-duotone" /> {t.rating.toFixed(1)}
                  </div>
                </div>
                <div className="tc-muted" style={{ fontSize: 14, lineHeight: 1.5 }}>
                  {t.description}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span className="tc-tag">{labelForCategory(t.category)}</span>
                  <span className="tc-tag">Grades {t.grade.toUpperCase()}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="tc-btn primary" onClick={() => alert(`Launching ${t.title}`)}>
                    <span className="i-ph:rocket-launch-duotone" /> Launch
                  </button>
                  <button className="tc-btn ghost" onClick={() => handleShare(t)}>
                    <span className="i-ph:share-network-duotone" /> Share
                  </button>
                  <button
                    aria-pressed={favorites.has(t.id)}
                    className="tc-btn ghost"
                    onClick={() => toggleFavorite(t.id)}
                    title={favorites.has(t.id) ? 'Unfavorite' : 'Favorite'}
                  >
                    <span
                      className="i-ph:star-duotone"
                      style={{ color: favorites.has(t.id) ? '#F59E0B' : undefined }}
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

function labelForCategory(c: Category): string {
  switch (c) {
    case 'math':
      return 'Math';
    case 'science':
      return 'Science';
    case 'reading':
      return 'Reading';
    case 'art':
      return 'Art';
    default:
      return 'Other';
  }
}
