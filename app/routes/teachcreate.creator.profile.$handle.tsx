import { useMemo, useState } from 'react';
import { useParams } from '@remix-run/react';
import { useTCCart } from '~/teachcreate/state/cart';

type ProfileTool = {
  id: string;
  title: string;
  category: 'math' | 'science' | 'language' | 'social';
  grades: string;
  price: number;
  emoji: string;
  tint: 'indigo' | 'purple' | 'green' | 'rose' | 'amber';
  rating: number;
  reviews: number;
};

const PROFILE: Record<string, { name: string; title: string; bio: string; initials: string }> = {
  sarah: {
    name: 'Sarah Mitchell',
    title: '4th Grade Teacher & Educational Innovator',
    bio: 'Passionate about creating engaging, interactive learning experiences that make math and science fun for elementary students. 15+ years of classroom experience transformed into digital tools.',
    initials: 'SM',
  },
};

const PINNED: ProfileTool[] = [
  {
    id: 'math-quiz',
    title: 'Math Quiz Master',
    category: 'math',
    grades: 'Grades 3-5',
    price: 4.99,
    emoji: '🧮',
    tint: 'indigo',
    rating: 5,
    reviews: 342,
  },
  {
    id: 'science-lab',
    title: 'Virtual Science Lab',
    category: 'science',
    grades: 'Grades 4-6',
    price: 7.99,
    emoji: '🔬',
    tint: 'purple',
    rating: 5,
    reviews: 189,
  },
  {
    id: 'data-detective',
    title: 'Data Detective',
    category: 'math',
    grades: 'Grades 4-5',
    price: 5.99,
    emoji: '📊',
    tint: 'green',
    rating: 5,
    reviews: 267,
  },
];

const ALL_TOOLS: ProfileTool[] = [
  ...PINNED,
  {
    id: 'story-builder',
    title: 'Story Builder',
    category: 'language',
    grades: 'Grades 2-4',
    price: 0,
    emoji: '📖',
    tint: 'rose',
    rating: 5,
    reviews: 156,
  },
  {
    id: 'geometry-explorer',
    title: 'Geometry Explorer',
    category: 'math',
    grades: 'Grades 3-6',
    price: 3.99,
    emoji: '📐',
    tint: 'amber',
    rating: 4,
    reviews: 89,
  },
  {
    id: 'history-timeline',
    title: 'History Timeline',
    category: 'social',
    grades: 'Grades 4-6',
    price: 6.99,
    emoji: '🏛️',
    tint: 'rose',
    rating: 5,
    reviews: 134,
  },
];

export default function PublicProfile() {
  const { handle } = useParams();
  const { add, openDrawer } = useTCCart();
  const [isFollowing, setIsFollowing] = useState<boolean>(false);
  const [category, setCategory] = useState<'all' | 'math' | 'science' | 'language' | 'social' | 'free'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'recent' | 'rating' | 'price-low' | 'price-high'>('popular');
  const [query, setQuery] = useState<string>('');

  const profile = useMemo(() => {
    const key = (handle ?? '').toLowerCase();
    return PROFILE[key] ?? PROFILE.sarah;
  }, [handle]);

  const pinned = PINNED;

  const tools = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = ALL_TOOLS.filter((t) => {
      const matchesCategory = category === 'all' || (category === 'free' ? t.price === 0 : t.category === category);
      const matchesQuery = !q || t.title.toLowerCase().includes(q) || t.grades.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });

    switch (sortBy) {
      case 'popular':
        list = [...list].sort((a, b) => b.reviews - a.reviews);
        break;
      case 'recent':
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
    }

    return list;
  }, [category, sortBy, query]);

  const bannerGradient = 'linear-gradient(135deg, #4F46E5, #7C3AED)';

  const bgForTint = (t: ProfileTool['tint']) =>
    t === 'indigo'
      ? 'linear-gradient(135deg, #4F46E5, #F59E0B)'
      : t === 'purple'
        ? 'linear-gradient(135deg, #8B5CF6, #7C3AED)'
        : t === 'green'
          ? 'linear-gradient(135deg, #10B981, #059669)'
          : t === 'amber'
            ? 'linear-gradient(135deg, #F59E0B, #D97706)'
            : 'linear-gradient(135deg, #EC4899, #DB2777)';

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* Banner */}
      <section
        className="tc-card"
        style={{ padding: 0, overflow: 'hidden', borderRadius: 20, boxShadow: '0 8px 25px rgba(79,70,229,0.2)' }}
      >
        <div style={{ position: 'relative', minHeight: 300, background: bannerGradient }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.25,
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
            }}
          />
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              padding: 20,
              color: 'white',
              display: 'flex',
              alignItems: 'flex-end',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, width: '100%' }}>
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  border: '4px solid white',
                  background: 'linear-gradient(135deg, #F59E0B, #EF4444)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 800,
                  fontSize: 36,
                  boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                }}
              >
                {profile.initials}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  className="tc-h2"
                  style={{ fontSize: 32, color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.36)' }}
                >
                  {profile.name}
                </div>
                <div style={{ fontSize: 16, opacity: 0.95, marginTop: 6 }}>{profile.title}</div>
                <div style={{ fontSize: 16, opacity: 0.95, marginTop: 10, maxWidth: 680 }}>{profile.bio}</div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <button
                  className="tc-btn primary"
                  onClick={() => setIsFollowing((v) => !v)}
                  title={isFollowing ? 'Unfollow' : 'Follow'}
                >
                  <span className={isFollowing ? 'i-ph:check-circle-duotone' : 'i-ph:user-plus-duotone'} />
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button className="tc-btn ghost" onClick={() => alert('Support this teacher')}>
                  <span className="i-ph:coffee-duotone" /> Buy Coffee
                </button>
                <button
                  className="tc-btn ghost"
                  onClick={async () => {
                    try {
                      if (navigator.share) {
                        await navigator.share({ title: `${profile.name} on TeachCreate`, url: window.location.href });
                      } else {
                        await navigator.clipboard.writeText(window.location.href);
                      }
                    } catch {}
                  }}
                >
                  <span className="i-ph:share-network-duotone" /> Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & badges */}
      <section className="tc-card" style={{ padding: 20 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 20,
            marginBottom: 20,
          }}
        >
          {[
            { v: '12,847', l: 'Classroom Uses' },
            { v: '2,156', l: 'Teachers Reached' },
            { v: '4.9', l: 'Average Rating' },
            { v: '847', l: 'Followers' },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: 'center' }}>
              <div className="tc-h2" style={{ fontSize: 32, color: '#4F46E5' }}>
                {s.v}
              </div>
              <div className="tc-muted" style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--tc-accent)', paddingTop: 16 }}>
          <div className="tc-h2" style={{ fontSize: 18, marginBottom: 10 }}>
            Achievement Badges
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {[
              { icon: '🏆', name: 'Top Creator', desc: 'Top 1% of creators this year' },
              { icon: '⭐', name: '5-Star Educator', desc: 'Consistently high ratings' },
              { icon: '🎯', name: 'Math Specialist', desc: 'Expert in mathematics education' },
              { icon: '🚀', name: 'Innovation Leader', desc: 'Pioneer in educational technology' },
            ].map((b) => (
              <div
                key={b.name}
                className="tc-card"
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12 }}
              >
                <div style={{ fontSize: 22 }}>{b.icon}</div>
                <div style={{ display: 'grid' }}>
                  <div style={{ fontWeight: 700 }}>{b.name}</div>
                  <div className="tc-muted" style={{ fontSize: 13 }}>
                    {b.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pinned */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div className="tc-h2" style={{ fontSize: 22 }}>
            Pinned Creations
          </div>
          <div className="tc-muted">Most popular and recommended</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {pinned.map((t) => (
            <article key={t.id} className="tc-card" style={{ position: 'relative', overflow: 'hidden' }}>
              <span
                className="tc-badge"
                style={{ position: 'absolute', left: 12, top: 12, background: '#F59E0B', color: 'white' }}
              >
                📌 Pinned
              </span>
              <div
                style={{
                  height: 180,
                  background: bgForTint(t.tint),
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 48,
                }}
              >
                {t.emoji}
              </div>
              <div style={{ padding: 16, display: 'grid', gap: 10 }}>
                <div className="tc-h2" style={{ fontSize: 18 }}>
                  {t.title}
                </div>
                <div className="tc-muted" style={{ fontSize: 13 }}>
                  {labelForCategory(t.category)} • {t.grades}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ color: '#F59E0B' }}>⭐</span>
                    <span className="tc-muted" style={{ fontSize: 13 }}>
                      ({t.reviews})
                    </span>
                  </div>
                  <div className="tc-h2" style={{ fontSize: 18, color: '#4F46E5' }}>
                    {t.price > 0 ? `$${t.price.toFixed(2)}` : 'Free'}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="tc-btn primary"
                    onClick={() => {
                      add({ id: t.id, title: t.title, price: t.price, image: '' });
                      openDrawer();
                    }}
                  >
                    <span className="i-ph:shopping-cart-simple-duotone" /> Add to Cart
                  </button>
                  <button className="tc-btn ghost" onClick={() => alert(`Preview ${t.title}`)}>
                    <span className="i-ph:eye-duotone" /> Preview
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="tc-card" style={{ padding: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div className="tc-h2" style={{ fontSize: 22 }}>
            All Creations ({ALL_TOOLS.length} tools)
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <span
                className="i-ph:magnifying-glass-duotone"
                style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${profile.name.split(' ')[0]}'s tools...`}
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
              onChange={(e) => setSortBy(e.target.value as any)}
              style={{ padding: 10, border: '1px solid var(--tc-accent)', borderRadius: 10 }}
            >
              <option value="popular">Most Popular</option>
              <option value="recent">Most Recent</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
          {(
            [
              { k: 'all', l: 'All Tools' },
              { k: 'math', l: 'Mathematics' },
              { k: 'science', l: 'Science' },
              { k: 'language', l: 'Language Arts' },
              { k: 'social', l: 'Social Studies' },
              { k: 'free', l: 'Free Tools' },
            ] as const
          ).map((c) => (
            <button
              key={c.k}
              className={`tc-pill ${category === c.k ? 'active' : ''}`}
              onClick={() => setCategory(c.k)}
            >
              {c.l}
            </button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
          {tools.map((t) => (
            <article key={t.id} className="tc-card" style={{ overflow: 'hidden' }}>
              <div
                style={{
                  height: 180,
                  background: bgForTint(t.tint),
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 48,
                }}
              >
                {t.emoji}
              </div>
              <div style={{ padding: 16, display: 'grid', gap: 10 }}>
                <div className="tc-h2" style={{ fontSize: 18 }}>
                  {t.title}
                </div>
                <div className="tc-muted" style={{ fontSize: 13 }}>
                  {labelForCategory(t.category)} • {t.grades}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ color: '#F59E0B' }}>⭐</span>
                    <span className="tc-muted" style={{ fontSize: 13 }}>
                      ({t.reviews})
                    </span>
                  </div>
                  <div className="tc-h2" style={{ fontSize: 18, color: t.price === 0 ? '#10B981' : '#4F46E5' }}>
                    {t.price === 0 ? 'Free' : `$${t.price.toFixed(2)}`}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {t.price === 0 ? (
                    <button className="tc-btn primary" onClick={() => alert('Downloading free tool')}>
                      <span className="i-ph:arrow-circle-down-duotone" /> Download Free
                    </button>
                  ) : (
                    <button
                      className="tc-btn primary"
                      onClick={() => {
                        add({ id: t.id, title: t.title, price: t.price, image: '' });
                        openDrawer();
                      }}
                    >
                      <span className="i-ph:shopping-cart-simple-duotone" /> Add to Cart
                    </button>
                  )}
                  <button className="tc-btn ghost" onClick={() => alert(`Preview ${t.title}`)}>
                    <span className="i-ph:eye-duotone" /> Preview
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <button className="tc-btn ghost" onClick={() => alert('Load more')}>
            <span className="i-ph:arrow-circle-down-duotone" /> Load More Tools
          </button>
        </div>
      </section>
    </div>
  );
}

function labelForCategory(c: ProfileTool['category']): string {
  switch (c) {
    case 'math':
      return 'Mathematics';
    case 'science':
      return 'Science';
    case 'language':
      return 'Language Arts';
    case 'social':
      return 'Social Studies';
    default:
      return 'Other';
  }
}
