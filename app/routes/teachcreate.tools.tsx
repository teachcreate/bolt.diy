import { useEffect, useMemo, useState } from 'react';
import { TcLayout } from '~/teachcreate/layout/TCLayout';
import { useTCCart } from '~/teachcreate/state/cart';

type UnifiedTool = {
  id: string;
  name: string;
  description?: string;
  kind: 'mcp' | 'marketplace' | 'builtin';
  executable: boolean;
  icon?: string;
  metadata?: Record<string, unknown>;
};

export default function TeachCreateTools() {
  const { add, openDrawer } = useTCCart();
  const [tools, setTools] = useState<UnifiedTool[]>([]);
  const [q, setQ] = useState('');
  const [executing, setExecuting] = useState<string | null>(null);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api.tools');
        const json = (await res.json()) as { tools?: UnifiedTool[] };
        setTools(json.tools || []);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();

    if (!term) {
      return tools;
    }

    return tools.filter(
      (t) => t.name.toLowerCase().includes(term) || (t.description || '').toLowerCase().includes(term),
    );
  }, [tools, q]);

  const executeMcp = async (tool: UnifiedTool) => {
    setExecuting(tool.id);
    setResult(null);
    setError(null);

    try {
      const res = await fetch('/api.tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: tool.id, args: {} }),
      });
      const json = (await res.json()) as { result?: unknown; error?: string };

      if (!res.ok) {
        throw new Error(json.error || 'Execution failed');
      }

      setResult({ id: tool.id, result: json.result as any });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setExecuting(null);
    }
  };

  const addToCart = (tool: UnifiedTool) => {
    const meta = tool.metadata || {};
    const price = typeof meta.price === 'number' ? meta.price : 0;
    const image = typeof meta.image === 'string' ? (meta.image as string) : undefined;
    add({ id: tool.id, title: tool.name, price, image });
    openDrawer();
  };

  return (
          <TcLayout>
      <div style={{ display: 'grid', gap: 16 }}>
        <section className="tc-card" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tools..."
            style={{
              flex: 1,
              minWidth: 260,
              padding: '10px 12px',
              borderRadius: 12,
              border: '2px solid var(--tc-accent)',
            }}
          />
          <span className="tc-badge">{filtered.length} tools</span>
        </section>

        {error ? (
          <div className="tc-card" style={{ padding: 12, color: 'var(--tc-danger)' }}>
            {error}
          </div>
        ) : null}

        {result ? (
          <div className="tc-card" style={{ padding: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Last Execution Result</div>
            <pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{JSON.stringify(result, null, 2)}</pre>
          </div>
        ) : null}

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 12,
          }}
        >
          {filtered.map((t) => (
            <article key={t.id} className="tc-card" style={{ padding: 12, display: 'grid', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{t.name}</div>
                  <div className="tc-muted" style={{ fontSize: 13 }}>
                    {t.description}
                  </div>
                </div>
                <span className="tc-badge">{t.kind}</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {t.kind === 'mcp' ? (
                  <button className="tc-btn primary" onClick={() => executeMcp(t)} disabled={executing === t.id}>
                    {executing === t.id ? 'Executing…' : 'Execute'}
                  </button>
                ) : null}
                {t.kind === 'marketplace' ? (
                  <button className="tc-btn secondary" onClick={() => addToCart(t)}>
                    Add to cart
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </section>
      </div>
          </TcLayout>
  );
}
