// AFTERWORD age gate — Vercel Edge Middleware (framework-agnostic).
// Mirrors the Cloudflare worker: every public page requires the vage=1
// cookie (set for 30 days by the /18-plus/ gate page). Without it, the
// request is rewritten to the gate with ?next= pointing back to the page
// asked for. /go/ redirects, static assets and the gate itself are exempt,
// exactly as in the worker (where /go/ and assets ran before the gate check).

const EXEMPT_PREFIXES = ['/18-plus', '/go/', '/assets/'];
const EXEMPT_PATHS = new Set([
  '/favicon.svg',
  '/favicon.ico',
  '/robots.txt',
  '/51ccd9502d035bffcc4a.txt',
]);

function hasAgeCookie(request) {
  const raw = request.headers.get('cookie') || '';
  return raw.split(';').some((part) => part.trim() === 'vage=1');
}

function safeNext(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
    ? value
    : '/';
}

export default function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname;

  if (path === '/18-plus' || path === '/18-plus/') {
    // Already confirmed: bounce to the requested page, like the worker.
    if (hasAgeCookie(request)) {
      return Response.redirect(
        new URL(safeNext(url.searchParams.get('next')), url.origin), 302);
    }
    return; // serve the gate page
  }

  if (EXEMPT_PATHS.has(path) || EXEMPT_PREFIXES.some((p) => path.startsWith(p))) {
    return;
  }

  if (hasAgeCookie(request)) return;

  const gate = new URL('/18-plus/', url.origin);
  gate.searchParams.set('next', path + url.search);
  return new Response(null, {
    headers: { 'x-middleware-rewrite': gate.toString() },
  });
}

export const config = {
  matcher: ['/((?!assets/|go/|favicon\\.|robots\\.txt|51ccd9502d035bffcc4a\\.txt).*)'],
};
