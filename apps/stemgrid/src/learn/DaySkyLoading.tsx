import o from '@/onboard/onboard.module.css';

/* A loading screen on the learner app's day sky with a spinner, so a click shows at once instead of waiting on the
   old page. Used by /learn's home and /marketplace (both open under the day sky). */
export default function DaySkyLoading() {
  return (
    <div className={o.page} aria-busy="true" style={{ display: 'grid', placeItems: 'center', background: 'linear-gradient(180deg, #8fd0ff 0%, #bfe6ff 32%, #e4f4ff 68%, #f6fbff 100%)' }}>
      <span className={o.spinner} role="status" aria-label="Loading" />
    </div>
  );
}
