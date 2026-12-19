'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/** Back or Forward can bring a page back from the browser's back-forward cache, frozen as it was left, with the
    progress it had then. When that happens, fetch the page's data again so it shows the lessons finished since.
    (Next's own cache is cleared by the lesson actions, which call revalidatePath.) */
export function useFreshOnReturn() {
  const router = useRouter();
  useEffect(() => {
    const shown = (e: PageTransitionEvent) => { if (e.persisted) router.refresh(); };
    addEventListener('pageshow', shown);
    return () => removeEventListener('pageshow', shown);
  }, [router]);
}
