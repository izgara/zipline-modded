export const RESERVED_ROUTES = [
  '/dashboard',
  '/auth',
  '/api',
  '/raw',
  '/r',
  '/invite',
  '/view',
  '/profile',
  '/download',
  '/robots.txt',
  '/manifest.json',
  '/favicon.ico',
] as const;

// A username is served at the root as /<username>, so it must not collide with a
// route the router matches first - otherwise that user's profile is unreachable.
// The files, urls and file-request routes are configurable (default /u, /go and
// /request), so they are passed in rather than hard-coded. The file-request route
// must NOT be in RESERVED_ROUTES: the config check refuses a file-request route that
// is in that list, and the site would not start (it did not, 2026-12-28).
export function isReservedUsername(username: string, ...routes: (string | undefined)[]): boolean {
  const strip = (route: string) => route.replace(/^\/+/, '').toLowerCase();

  const reserved = new Set<string>([
    ...RESERVED_ROUTES.map(strip),
    'folder',
    ...routes.filter((r): r is string => !!r).map(strip),
  ]);
  reserved.delete('');

  return reserved.has(username.trim().toLowerCase());
}
