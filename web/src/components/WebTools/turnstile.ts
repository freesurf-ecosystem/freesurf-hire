// Cloudflare Turnstile for the logged-out web tools. One invisible widget per
// page; getTurnstileToken() runs a fresh check for each request (tokens are
// single use).

export const TURNSTILE_SITE_KEY = '0x4AAAAAAGxjS77g2YLBLkSh';
// Same-site API paths (routed to the Reader worker on the free.surf zone).
export const READER_API = '/reader/api';
export const TRANSCRIBER_API = '/transcriber/api';

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      execute: (id: string) => void;
      reset: (id: string) => void;
    };
  }
}

let scriptPromise: Promise<void> | null = null;
function loadScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    if (window.turnstile) return resolve();
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Could not load the bot check'));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

let widgetId: string | null = null;
let pending: { resolve: (t: string) => void; reject: (e: Error) => void } | null = null;

export async function getTurnstileToken(container: HTMLElement): Promise<string> {
  await loadScript();
  const ts = window.turnstile!;
  return new Promise((resolve, reject) => {
    pending = { resolve, reject };
    if (!widgetId) {
      widgetId = ts.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        execution: 'execute',
        appearance: 'interaction-only',
        callback: (token: string) => pending?.resolve(token),
        'error-callback': () => pending?.reject(new Error('Bot check failed. Please try again.')),
        'expired-callback': () => ts.reset(widgetId!),
      });
    } else {
      ts.reset(widgetId);
    }
    ts.execute(widgetId);
  });
}
