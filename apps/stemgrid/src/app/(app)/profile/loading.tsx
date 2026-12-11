import o from '@/onboard/onboard.module.css';

/* While the profile loads: the learner app's night sky and a spinner, so the page doesn't flash white. */
export default function Loading() {
  return (
    <div className={o.page} aria-busy="true" style={{ display: 'grid', placeItems: 'center', background: '#08071a' }}>
      <span className={o.spinner} role="status" aria-label="Loading" />
    </div>
  );
}
