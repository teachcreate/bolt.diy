import { useMemo, useRef, useState } from 'react';
import { tools as allTools, type Tool } from '~/teachcreate/mocks/tools';
import { TcModal } from '~/teachcreate/components/common/TCModal';
import { useTCCart } from '~/teachcreate/state/cart';

export default function Explore() {
  const [tab, setTab] = useState<'Tools' | 'Games' | 'Resources'>('Tools');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Tool | null>(null);
  const { add, openDrawer } = useTCCart();
  const tools = useMemo(() => allTools.filter((t) => t.title.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Hero */}
      <section className="tc-card" style={{ padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24, alignItems: 'center' }}>
          <div>
            <div className="tc-h1" style={{ fontSize: 36, marginBottom: 8 }}>
              Built by Teachers. For Teachers.
            </div>
            <div className="tc-muted" style={{ marginBottom: 16 }}>
              Classroom-ready tools, games, and resources from real teachers.
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              {(['Tools', 'Games', 'Resources'] as const).map((t) => (
                <button key={t} className={`tc-pill ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What type of design are you interested in?"
                style={{
                  flex: 1,
                  padding: '12px 14px',
                  borderRadius: 14,
                  border: '1px solid var(--tc-accent)',
                  outline: 'none',
                }}
              />
              <button className="tc-btn primary">
                <span className="i-ph:magnifying-glass-duotone" /> Search
              </button>
              <button className="tc-btn ghost">
                <span className="i-ph:sliders-horizontal-duotone" /> Filters
              </button>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              {['dashboard', 'landing page', 'e-commerce', 'logo', 'card'].map((tag) => (
                <span key={tag} className="tc-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="tc-card" style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
            <video
              src={allTools[0]?.demo}
              autoPlay
              muted
              loop
              playsInline
              style={{ width: '100%', height: 280, objectFit: 'cover' }}
            />
            <div className="tc-overlay-gradient" />
            <div style={{ position: 'absolute', right: 12, bottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <img
                src={allTools[0]?.creator.avatar}
                alt=""
                style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid white' }}
              />
              <span className="tc-badge">{allTools[0]?.creator.name}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <section style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <select className="tc-pill" defaultValue="Popular">
          <option>Popular</option>
          <option>Newest</option>
          <option>Top Rated</option>
        </select>
        <div style={{ display: 'flex', gap: 8 }}>
          {['Discover', 'Games & Activities', 'Lesson Plans', 'Visual Aids', 'Educational Games'].map((f) => (
            <button key={f} className="tc-pill">
              {f}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <button className="tc-btn ghost">
            <span className="i-ph:sliders-duotone" /> Filters
          </button>
        </div>
      </section>

      {/* Grid */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0,1fr))',
          gap: 16,
        }}
      >
        {tools.length === 0 &&
          Array.from({ length: 8 }).map((_, i) => (
            <div key={`s-${i}`} className="tc-card" style={{ padding: 12 }}>
              <div className="tc-skeleton" style={{ width: '100%', height: 160, marginBottom: 8 }} />
              <div className="tc-skeleton" style={{ width: '70%', height: 16, marginBottom: 6 }} />
              <div className="tc-skeleton" style={{ width: '50%', height: 12 }} />
            </div>
          ))}
        {tools.map((t) => (
          <article
            key={t.id}
            className="tc-card"
            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ position: 'relative' }}>
              <img src={t.image} alt="" style={{ width: '100%', height: 160, objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: 10, left: 10 }} className="tc-price">
                ${t.price}
              </div>
              <button
                aria-label="Favorite"
                className="tc-btn ghost"
                style={{ position: 'absolute', top: 6, right: 6, padding: 6 }}
                onClick={(e) => {
                  e.stopPropagation();

                  const btn = e.currentTarget as HTMLButtonElement;
                  btn.dataset.active = btn.dataset.active ? '' : 'true';
                }}
              >
                <span className="i-ph:heart-duotone" style={{ color: '#ef4444' }} />
              </button>
              <button
                aria-label="Play"
                className="tc-hover-overlay"
                style={{ color: 'white' }}
                onClick={() => setSelected(t)}
              >
                <span
                  className="i-ph:play-circle-duotone"
                  style={{ fontSize: 42, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.35))' }}
                />
              </button>
              <div className="tc-overlay-gradient" />
              <div className="tc-hover-hint">Hover to preview — click to open modal</div>
            </div>
            <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontWeight: 700 }} className="tc-clamp-1">
                {t.title}
              </div>
              <div className="tc-muted" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                <span className="i-ph:star-duotone" style={{ color: '#F59E0B' }} /> {t.rating} · {t.reviews} reviews
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <img src={t.creator.avatar} alt="" style={{ width: 24, height: 24, borderRadius: '50%' }} />
                <span className="tc-muted" style={{ fontSize: 13 }}>
                  {t.creator.name}
                </span>
              </div>
              <button
                className="tc-btn secondary"
                style={{ marginTop: 6 }}
                onClick={() => {
                  add({ id: t.id, title: t.title, price: t.price, image: t.image });
                }}
              >
                <span className="i-ph:plus-circle-duotone" /> Add to cart
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Modal */}
      <TcModal
        open={!!selected}
        onClose={() => setSelected(null)}
        ariaLabel="Product details"
        useHistory
        historyKey="product"
      >
        {selected && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.9fr', gap: 18, padding: 18 }}>
            {/* Left: Media and details */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div className="tc-h2" style={{ fontSize: 26 }}>
                  {selected.title}
                </div>
                <span className="tc-price">${selected.price}</span>
              </div>
              <div className="tc-muted" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <img src={selected.creator.avatar} alt="" style={{ width: 28, height: 28, borderRadius: '50%' }} />
                <span>{selected.creator.name}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <span className="i-ph:star-duotone" style={{ color: '#F59E0B' }} /> {selected.rating} ·{' '}
                  {selected.reviews} reviews
                </span>
              </div>
              <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden' }}>
                {selected.demo ? (
                  <video src={selected.demo} autoPlay muted loop controls style={{ width: '100%', display: 'block' }} />
                ) : (
                  <img src={selected.image} alt="" style={{ width: '100%', display: 'block' }} />
                )}
                <div className="tc-overlay-gradient" />
              </div>
              <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['interactive', 'student', 'logo', 'card'].map((tag) => (
                  <span key={tag} className="tc-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 12 }}>
                <div className="tc-muted" style={{ marginBottom: 8 }}>
                  Classroom-ready tool with interactive features, embeddable assets, and printable resources.
                </div>
                <ul style={{ paddingLeft: 18, display: 'grid', gap: 4 }}>
                  <li>Interactive, student-friendly UI</li>
                  <li>Works on desktop and tablet</li>
                  <li>Includes printable resources</li>
                </ul>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                <a href="/teachcreate/checkout" className="tc-btn primary lg">
                  <span className="i-ph:lightning-duotone" /> Buy Now
                </a>
                <button
                  className="tc-btn secondary lg"
                  onClick={() => {
                    add({ id: selected.id, title: selected.title, price: selected.price, image: selected.image });
                    openDrawer();
                  }}
                >
                  <span className="i-ph:plus-circle-duotone" /> Add to cart
                </button>
              </div>
            </div>
            {/* Right: Suggestions and creator */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="tc-card" style={{ padding: 12 }}>
                <div className="tc-section-title">More like this</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
                  {allTools.slice(0, 4).map((t) => (
                    <img key={t.id} src={t.image} alt="" className="tc-thumb" />
                  ))}
                </div>
              </div>
              <div className="tc-card" style={{ padding: 12 }}>
                <div className="tc-section-title">From this creator</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
                  {allTools.slice(1, 5).map((t) => (
                    <img key={t.id} src={t.image} alt="" className="tc-thumb" />
                  ))}
                </div>
              </div>
              <div className="tc-card" style={{ padding: 12 }}>
                <div className="tc-section-title">Creator</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={selected.creator.avatar} alt="" style={{ width: 40, height: 40, borderRadius: '50%' }} />
                  <div style={{ display: 'grid' }}>
                    <div style={{ fontWeight: 700 }}>{selected.creator.name}</div>
                    <div className="tc-muted" style={{ fontSize: 12 }}>
                      Top-rated teacher creator
                    </div>
                  </div>
                </div>
              </div>
              <div className="tc-muted" style={{ fontSize: 12 }}>
                Support · License details · Refund policy
              </div>
            </aside>
          </div>
        )}
              </TcModal>
    </div>
  );
}
