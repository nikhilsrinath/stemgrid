import { useEffect, useRef } from 'react';

/* The steps of a one-page flow (the /start onboarding and lessons, the profile onboarding, the institution enquiry)
   as browser history entries, so the browser's Back and Forward move between steps like pages instead of leaving
   the flow, and a reload knows which step it was on.
   The URL stays the same: the step lives in the entry's history.state under `key`, with how many of the flow's steps
   are behind it. Next.js passes such entries straight through (they carry its own state, copied from the current
   entry) and keeps them on Back/Forward and on reload. It only rewrites an entry without them when it refreshes the
   page itself (a server action that revalidates), so the step is written back after the next render. */

type Entry<T> = { s: T; n: number };

const here = () => location.pathname + location.search;
const entry = <T,>(key: string) => history.state?.[key] as Entry<T> | undefined;
function write<T>(key: string, e: Entry<T>, push = false) {
  const state = { ...history.state, [key]: e };
  if (push) history.pushState(state, ''); else history.replaceState(state, '');
}

/** The step the current history entry was on (after a reload, or Back/Forward into the page), if any. */
export function savedStep<T>(key: string): T | undefined {
  return typeof window === 'undefined' ? undefined : entry<T>(key)?.s;
}

/** onPop: Back or Forward landed on one of this flow's entries; show its step.
    fresh: the page doesn't restore steps (what was typed is gone after a reload), so its entry is reset to the step shown. */
export function useStepHistory<T>(key: string, step: T, onPop: (step: T) => void, { fresh = false } = {}) {
  const live = useRef({ step, onPop, n: 0, url: '' });
  useEffect(() => { live.current.step = step; live.current.onPop = onPop; });

  useEffect(() => {
    const l = live.current;
    l.url = here(); l.n = entry(key)?.n ?? 0;
    if (fresh) write(key, { s: l.step, n: l.n });
    const pop = (e: PopStateEvent) => {
      const to = e.state?.[key] as Entry<T> | undefined;
      if (!to || here() !== l.url) return;              // another page's entry: Next.js takes it from here
      l.n = to.n;
      l.onPop(to.s);
    };
    addEventListener('popstate', pop);
    return () => removeEventListener('popstate', pop);
  }, [key]);   // eslint-disable-line react-hooks/exhaustive-deps

  // mark the entry with its step: on the first visit, and again after a refresh rewrote it
  useEffect(() => {
    if (here() === live.current.url && !entry(key)) write(key, { s: step, n: live.current.n });
  });

  return {
    /** Go on to a step, as a new history entry. */
    push(s: T) { live.current.n += 1; write(key, { s, n: live.current.n }, true); },
    /** Show a step in place of this one, without a new entry. */
    replace(s: T) { write(key, { s, n: live.current.n }); },
    /** The in-page back button: the browser's Back when the previous entry is a step of this flow (false if not). */
    back() { if (!live.current.n) return false; history.back(); return true; },
    /** Leave the flow: back to the page before its first step. */
    exit() { history.go(-(live.current.n + 1)); },
  };
}
