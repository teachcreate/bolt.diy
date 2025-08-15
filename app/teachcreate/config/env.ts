// Client-safe publishable key (must start with VITE_ in Vite environments)
export const TC_STRIPE_PUBLISHABLE_KEY: string = (import.meta as any)?.env?.VITE_TC_STRIPE_PUBLISHABLE_KEY || '';

/*
 * Note: Secret key should only be used on the server. We'll wire server usage later via a server route.
 * Keep any server-only access out of client bundles.
 */
