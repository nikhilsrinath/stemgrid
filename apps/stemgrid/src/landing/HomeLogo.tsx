'use client';

/* The StemGrid logo link in the landing's top bar and footer. On the landing itself it glides back to the top
   (the page's own smooth scroll) instead of reloading; anywhere else (the legal pages) it is a plain link home. */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { smoothTo } from './SmoothScroll';

export default function HomeLogo({ className, children }: { className?: string; children: ReactNode }) {
  const path = usePathname();
  return (
    <Link href="/" className={className} aria-label="StemGrid home" onClick={e => {
      if (path !== '/' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      smoothTo(0);
    }}>{children}</Link>
  );
}
