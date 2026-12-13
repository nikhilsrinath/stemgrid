/* Google Analytics events (GA4, the gtag snippet in src/app/layout.tsx; it only sends on stemgrid.in). Counts only:
   never a name, an email or anything that says who someone is. The console's Learners page has the real numbers
   (lesson attempts in the database); these let GA line lessons up with the pages people came from. */
type Gtag = (cmd: 'event', name: string, params?: Record<string, string | number | boolean>) => void;

export function track(name: 'lesson_start' | 'lesson_complete' | 'lesson_quit', params: Record<string, string | number | boolean> = {}) {
  try { (window as unknown as { gtag?: Gtag }).gtag?.('event', name, params); } catch { /* analytics never breaks the page */ }
}
