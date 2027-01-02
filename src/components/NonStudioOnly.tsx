'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export default function NonStudioOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/studio' || pathname?.startsWith('/studio/')) return null;
  return <>{children}</>;
}
