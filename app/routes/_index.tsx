import { json, type MetaFunction } from '@remix-run/cloudflare';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from '@remix-run/react';
import { TcLayout } from '~/teachcreate/layout/TCLayout';
import { useTCCart } from '~/teachcreate/state/cart';
import homeStyles from '~/teachcreate/styles/home.css?url';
import themeUrl from '~/teachcreate/styles/tc-theme.css?url';

export const meta: MetaFunction = () => {
  return [
    { title: 'TeachCreate.io - Built by Teachers, For Teachers' },
    { name: 'description', content: 'Explore classroom-ready games, tools, and resources — made by real teachers.' },
  ];
};

export const loader = () => json({});

/**
 * Landing page component for Bolt
 * Note: Settings functionality should ONLY be accessed through the sidebar menu.
 * Do not add settings button/panel to this landing page as it was intentionally removed
 * to keep the UI clean and consistent with the design system.
 */
export function links() {
  return [
    { rel: 'stylesheet', href: themeUrl },
    { rel: 'stylesheet', href: homeStyles },
  ];
}

function ProductCard({ id, title, price, gradient }: { id: string; title: string; price: number; gradient: string }) {
  const { add, openDrawer } = useTCCart();
  return (
    <div className="product-card" onClick={() => openModal(id)}>
      <div className="product-image" style={{ background: gradient }}>
        <div className="product-overlay">
          <span className="price-badge">${price.toFixed(2)}</span>
          <button
            className="favorite-btn"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            ♡
          </button>
        </div>
        <div className="play-overlay">
          <button className="play-button">▶</button>
        </div>
        <div className="preview-hint">Hover to preview — click to open modal</div>
      </div>
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <div className="product-rating">
          <span>★★★★★</span>
          <span className="rating-count">(24)</span>
        </div>
        <div className="product-footer">
          <div className="creator-info">
            <div className="creator-avatar" />
            <span className="creator-name">Creator</span>
          </div>
          <button
            className="add-to-cart"
            onClick={(e) => {
              e.stopPropagation();
              add({ id, title, price, image: '/logo.svg' }, 1);
              openDrawer();
            }}
          >
            + Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

function openModal(productId: string) {
  const overlay = document.getElementById('tc-modal-overlay');
  const urlEl = document.getElementById('tc-modal-url');

  if (!overlay || !urlEl) {
    return;
  }

  urlEl.textContent = `teachcreate.io/product/${productId}`;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('tc-modal-overlay');

  if (!overlay) {
    return;
  }

  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

export default function Index() {
  const [activeTab, setActiveTab] = useState<'Tools' | 'Games' | 'Resources'>('Tools');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const overlay = document.getElementById('tc-modal-overlay');

    function onEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeModal();
      }
    }

    function onOverlay(e: MouseEvent) {
      if (e.target === overlay) {
        closeModal();
      }
    }
    document.addEventListener('keydown', onEsc);
    overlay?.addEventListener('click', onOverlay);

    return () => {
      document.removeEventListener('keydown', onEsc);
      overlay?.removeEventListener('click', onOverlay as any);
    };
  }, []);

  const products = useMemo(
    () => [
      {
        id: 'qotd-tracker',
        title: 'QOTD Attendance Tracker Space Theme',
        price: 7.0,
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
      {
        id: 'math-games',
        title: 'Interactive Math Games Bundle',
        price: 12.0,
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
      {
        id: 'reading-comprehension',
        title: 'Reading Comprehension Toolkit',
        price: 9.5,
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      },
      {
        id: 'science-lab',
        title: 'Virtual Science Lab Experiments',
        price: 15.0,
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      },
      {
        id: 'writing-prompts',
        title: 'Creative Writing Prompts Collection',
        price: 6.0,
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      },
      {
        id: 'classroom-management',
        title: 'Classroom Management Dashboard',
        price: 8.5,
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      },
      {
        id: 'history-timeline',
        title: 'Interactive History Timeline',
        price: 11.0,
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      },
      {
        id: 'vocabulary-builder',
        title: 'Vocabulary Builder Game Set',
        price: 5.5,
        gradient: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
      },
    ],
    [],
  );

  return (
          <TcLayout>
      <div className="tc-home">
        <section className="hero">
          <div className="hero-content">
            <h1>Built by Teachers, For Teachers.</h1>
            <p className="subhead">
              Explore hundreds of classroom-ready games, tools, and interactive resources — made by real teachers, just
              like you.
            </p>

            <div className="tabs">
              {(['Tools', 'Games', 'Resources'] as const).map((tab) => (
                <button
                  key={tab}
                  className={`tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="search-container">
              <input
                ref={searchRef}
                type="text"
                className="search-bar"
                placeholder="Search educational tools, games, resources"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    /* plug search later */
                  }
                }}
              />
              <button className="search-button" onClick={() => searchRef.current?.focus()}>
                🔍
              </button>
            </div>

            <div className="popular-tags">
              {['dashboard', 'landing page', 'e-commerce', 'logo', 'card'].map((t) => (
                <button
                  key={t}
                  className="tag"
                  onClick={() => {
                    if (searchRef.current) {
                      searchRef.current.value = t;
                    }
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="demo-card">
              <div className="demo-screen">
                <div className="demo-content">
                  <div className="demo-bar filled" />
                  <div className="demo-bar" />
                  <div className="demo-bar filled" />
                  <div className="demo-bar" />
                  <div className="demo-bar filled" />
                </div>
              </div>
              <div className="creator-badge">
                <div className="creator-avatar" />
                Reijo
              </div>
            </div>
          </div>
        </section>

        <section className="product-section">
          <div className="filter-bar">
            <div>
              <select>
                <option>Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
            <nav className="filter-nav">
              <Link to="#" className="active">
                Discover
              </Link>
              <Link to="#">Games & Activities</Link>
              <Link to="#">Lesson Plans</Link>
              <Link to="#">Visual Aids</Link>
              <Link to="#">Educational Games</Link>
            </nav>
            <button className="filters-button tc-btn secondary">Filters</button>
          </div>

          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </section>

        <div className="modal-overlay" id="tc-modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-url" id="tc-modal-url">
                teachcreate.io/product/
              </span>
              <button className="close-btn tc-btn ghost" onClick={closeModal}>
                ×
              </button>
            </div>
            <div className="modal-content">
              <div className="modal-main">
                <div className="modal-preview demo-screen" />
                <div className="modal-info">
                  <h2 style={{ fontFamily: 'Poppins, Inter, system-ui, sans-serif', fontWeight: 800 }}>
                    QOTD Attendance Tracker Space Theme
                  </h2>
                  <div
                    className="modal-creator"
                    style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0 16px' }}
                  >
                    <div className="modal-creator-avatar creator-avatar" style={{ width: 40, height: 40 }} />
                    <div>
                      <div style={{ fontWeight: 700 }}>Kimberly S.</div>
                      <div style={{ fontSize: 12, color: '#6B7280' }}>Elementary Teacher</div>
                    </div>
                    <button className="follow-btn tc-btn ghost" style={{ marginLeft: 8 }}>
                      + Follow
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                    <span style={{ fontSize: 22, fontWeight: 800, color: '#4F46E5' }}>$7.00</span>
                    <div className="product-rating">
                      <span>★★★★★</span>
                      <span className="rating-count">(24 reviews)</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                    <button className="buy-now-btn tc-btn primary">Buy Now</button>
                    <button className="modal-add-cart tc-btn ghost">Add to Cart</button>
                  </div>
                  <div className="modal-description">
                    Transform your daily attendance routine with this engaging space-themed Question of the Day tracker.
                    Perfect for elementary classrooms.
                  </div>
                </div>
              </div>
              <div className="modal-sidebar">
                <div className="sidebar-section">
                  <h4>More like this</h4>
                  <div className="related-items">
                    <div className="related-item">
                      <div className="related-thumb" />
                      <div className="related-info">
                        <div className="related-title">Ocean Theme Attendance</div>
                        <div className="related-price">$6.50</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <Link to="#">Support</Link>
              <Link to="#">License Details</Link>
              <Link to="#">Refund Policy</Link>
            </div>
          </div>
        </div>
      </div>
          </TcLayout>
  );
}
