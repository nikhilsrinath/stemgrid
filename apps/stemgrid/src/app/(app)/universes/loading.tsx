import o from '@/onboard/onboard.module.css';

/* The Universes map opens in night space: a spinner on the same dark, so a click shows at once. */
export default function Loading() {
  return (
    <div className={o.page} aria-busy="true" style={{ display: 'grid', placeItems: 'center', background: '#08071a' }}>
      <span className={o.spinner} role="status" aria-label="Loading" />
    </div>
  );
}
