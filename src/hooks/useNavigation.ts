'use client';

import { useRouter, usePathname } from 'next/navigation';
import { ROUTES } from '@/config/routes';
import { useMemo } from 'react';

export function useNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const currentRoute = useMemo(() => 
    ROUTES.find((route) => route.path === pathname), 
    [pathname]
  );

  const navigate = (path: string) => {
    router.push(path as any);
  };

  const isActive = (path: string) => pathname === path;

  return {
    routes: ROUTES,
    currentRoute,
    navigate,
    pathname,
    isActive,
  };
}