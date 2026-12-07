import o from '@/onboard/onboard.module.css';

/* While the profile loads: the learner app's white page and a spinner (no nav: the old top bar is parked). */
export default function Loading() {
  return (
    <div className={o.page} aria-busy="true" style={{ display: 'grid', placeItems: 'center' }}>
      <span className={o.spinner} role="status" aria-label="Loading" />
    </div>
  );
}
