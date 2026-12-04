const EXCLUDED_ROUTE_PREFIXES = ['/admin', '/auth', '/manager'];

export function shouldShowOrdersPaused(pathname: string | null, ordersPaused: boolean): boolean {
  return ordersPaused && pathname !== null &&
    !EXCLUDED_ROUTE_PREFIXES.some(prefix => pathname.startsWith(prefix));
}
