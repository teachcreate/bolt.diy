import type { ReactNode } from 'react';
import { useLocation } from '@remix-run/react';
import { TcHeader } from '~/teachcreate/components/header/TCHeader';
import { TcVerticalNav } from '~/teachcreate/components/nav/TCVerticalNav';
import { TcCartProvider } from '~/teachcreate/state/cart';
import { TcCartDrawer } from '~/teachcreate/components/cart/TCCartDrawer';

export function TcLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const hideSideNav =
    pathname === '/' ||
    pathname === '/teachcreate' ||
    pathname.startsWith('/teachcreate/toolkit') ||
    pathname.startsWith('/teachcreate/admin') ||
    pathname.startsWith('/teachcreate/settings') ||
    pathname.startsWith('/teachcreate/cart') ||
    pathname.startsWith('/teachcreate/checkout') ||
    pathname.startsWith('/teachcreate/confirmation');

  return (
    <div className="tc" style={{ background: 'var(--tc-bg-light)' }}>
      <TcCartProvider>
        <TcHeader />
        <div className="tc-container" style={{ display: 'flex', gap: 20, paddingTop: 20, paddingBottom: 40 }}>
          {!hideSideNav && (
            <aside style={{ width: 250, flexShrink: 0 }}>
              <TcVerticalNav />
            </aside>
          )}
          <main style={{ flex: 1, minWidth: 0 }}>{children}</main>
        </div>
        <TcCartDrawer />
      </TcCartProvider>
    </div>
  );
}
