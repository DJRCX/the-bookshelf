'use client';

import { useEffect } from 'react';
import { initializeData } from '@/data/seed';

export const DataInitializer = () => {
  useEffect(() => {
    initializeData();
  }, []);

  return null;
};
