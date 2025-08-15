import type { ActionFunctionArgs } from '@remix-run/cloudflare';

type IncomingItem = { id: string; title: string; price: number; qty: number };

export async function action({ request, context }: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { items } = (await request.json()) as { items: IncomingItem[] };

    if (!Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: 'No items' }), { status: 400 });
    }

    const secretKey =
      (context as any)?.cloudflare?.env?.TC_STRIPE_SECRET_KEY || (process as any)?.env?.TC_STRIPE_SECRET_KEY;

    if (!secretKey) {
      return new Response(JSON.stringify({ error: 'Stripe secret missing' }), { status: 500 });
    }

    const origin = new URL(request.url).origin;
    const successUrl = `${origin}/teachcreate/confirmation`;
    const cancelUrl = `${origin}/teachcreate/checkout`;

    // Build x-www-form-urlencoded body for Stripe API
    const body = new URLSearchParams();
    body.set('mode', 'payment');
    body.set('success_url', successUrl);
    body.set('cancel_url', cancelUrl);

    items.forEach((it, idx) => {
      body.set(`line_items[${idx}][price_data][currency]`, 'usd');
      body.set(`line_items[${idx}][price_data][product_data][name]`, it.title);
      body.set(`line_items[${idx}][price_data][unit_amount]`, String(Math.round(it.price * 100)));
      body.set(`line_items[${idx}][quantity]`, String(it.qty));
    });

    const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });

    if (!res.ok) {
      const txt = await res.text();
      return new Response(JSON.stringify({ error: 'Stripe error', detail: txt }), { status: 500 });
    }

    const data = (await res.json()) as { url?: string };

    if (!data.url) {
      return new Response(JSON.stringify({ error: 'No redirect URL' }), { status: 500 });
    }

    return new Response(JSON.stringify({ url: data.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (_e) {
    return new Response(JSON.stringify({ error: 'Unexpected error' }), { status: 500 });
  }
}
