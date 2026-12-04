import { shouldShowOrdersPaused } from '@/lib/orders-paused';

describe('orders paused route rule', () => {
  it('blocks public routes only when paused', () => {
    for (const pathname of ['/', '/catalog', '/catalog/product/1', '/cart', '/terms']) {
      expect(shouldShowOrdersPaused(pathname, true)).toBe(true);
      expect(shouldShowOrdersPaused(pathname, false)).toBe(false);
    }
    for (const pathname of ['/admin', '/admin/setup', '/administrator', '/auth', '/auth/login', '/manager', '/manager/orders']) {
      expect(shouldShowOrdersPaused(pathname, true)).toBe(false);
    }
    expect(shouldShowOrdersPaused(null, true)).toBe(false);
  });
});
