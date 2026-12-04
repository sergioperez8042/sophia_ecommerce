"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { ConfigService, CatalogConfig, DEFAULT_CATALOG_CONFIG } from '@/lib/firestore-services';
import { db } from '@/lib/firebase';

interface CatalogConfigContextType {
  groupByCategory: boolean;
  setGroupByCategory: (value: boolean) => Promise<void>;
  ordersPaused: boolean;
  setOrdersPaused: (value: boolean) => Promise<void>;
  isLoading: boolean;
}

const CatalogConfigContext = createContext<CatalogConfigContextType | undefined>(undefined);

const isFirebaseReady = () => typeof window !== 'undefined' && db !== null;

export function CatalogConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<CatalogConfig>(DEFAULT_CATALOG_CONFIG);
  const [isLoading, setIsLoading] = useState(true);

  const loadConfig = useCallback(async () => {
    if (!isFirebaseReady()) {
      setIsLoading(false);
      return;
    }
    try {
      const catalogConfig = await ConfigService.getCatalogConfig();
      setConfig(catalogConfig);
    } catch {
      // Use defaults on error
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  const updateConfig = async (key: keyof CatalogConfig, value: boolean) => {
    const previousValue = config[key];
    setConfig(current => ({ ...current, [key]: value }));
    try {
      await ConfigService.setCatalogConfig({ [key]: value });
    } catch {
      // Revert only this setting, preserving updates to other settings.
      setConfig(current => ({ ...current, [key]: previousValue }));
    }
  };

  const setGroupByCategory = (value: boolean) => updateConfig('group_by_category', value);
  const setOrdersPaused = (value: boolean) => updateConfig('orders_paused', value);

  return (
    <CatalogConfigContext.Provider
      value={{
        groupByCategory: config.group_by_category,
        setGroupByCategory,
        ordersPaused: config.orders_paused,
        setOrdersPaused,
        isLoading,
      }}
    >
      {children}
    </CatalogConfigContext.Provider>
  );
}

export function useCatalogConfig() {
  const context = useContext(CatalogConfigContext);
  if (context === undefined) {
    throw new Error('useCatalogConfig must be used within a CatalogConfigProvider');
  }
  return context;
}
