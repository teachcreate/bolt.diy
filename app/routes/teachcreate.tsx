import type { LinksFunction } from '@remix-run/cloudflare';
import { Outlet, Scripts, ScrollRestoration } from '@remix-run/react';
import { TcLayout } from '~/teachcreate/layout/TCLayout';
import themeUrl from '~/teachcreate/styles/tc-theme.css?url';

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: themeUrl },
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&display=swap' },
];

export default function TeachCreateLayout() {
  return (
          <TcLayout>
      <Outlet />
      <ScrollRestoration />
      <Scripts />
          </TcLayout>
  );
}
