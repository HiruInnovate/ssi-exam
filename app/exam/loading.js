export default function Loading() {
  return (
    <div className="route-loading-center" role="status" aria-live="polite">
      <span className="loader" style={{ width: '2rem', height: '2rem', color: 'var(--primary)' }} />
      <span>Preparing your exam area…</span>
    </div>
  );
}
