"use client";

import { usePathname } from 'next/navigation';
import { useCatalogConfig } from '@/store/CatalogConfigContext';
import { shouldShowOrdersPaused } from '@/lib/orders-paused';
import OrdersPausedNotice from './OrdersPausedNotice';

export default function OrdersPausedGate() {
  const pathname = usePathname();
  const { ordersPaused, isLoading } = useCatalogConfig();

  return !isLoading && shouldShowOrdersPaused(pathname, ordersPaused)
    ? <OrdersPausedNotice />
    : null;
}
