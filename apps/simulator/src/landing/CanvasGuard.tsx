'use client';

/* The 3D scenes are canvases, which browsers treat as pictures: right-click (or a long press on a phone) offers
   "Copy image" and "Save image as". They should feel like part of the page, so the landing page's canvases get no
   image menu. The rest of the page keeps its normal menu. The CSS half (no selecting, dragging or phone callout)
   is in landing.module.css. */

import { useEffect } from 'react';

export default function CanvasGuard() {
  useEffect(() => {
    const menu = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (t?.closest?.('main canvas, main img[data-scene]')) e.preventDefault();
    };
    document.addEventListener('contextmenu', menu);
    return () => document.removeEventListener('contextmenu', menu);
  }, []);
  return null;
}
