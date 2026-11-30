// Lightweight skeleton shown instantly by app/**/loading.js while a
// server-rendered page waits on MongoDB. Pure markup + CSS (see globals.css).
export default function RouteSkeleton({ cards = 4 }) {
  return (
    <div className="route-loading" role="status" aria-live="polite" aria-busy="true">
      <span className="skeleton" style={{ height: '2.25rem', width: 'min(320px, 70%)' }} />
      <span className="skeleton" style={{ height: '1rem', width: 'min(460px, 90%)', marginTop: '0.9rem' }} />
      <div className="route-loading-grid">
        {Array.from({ length: cards }).map((_, i) => (
          <div key={i} className="glass-panel" style={{ padding: '1.5rem' }}>
            <span className="skeleton" style={{ height: '1.25rem', width: '60%' }} />
            <span className="skeleton" style={{ height: '0.85rem', width: '90%', marginTop: '1rem' }} />
            <span className="skeleton" style={{ height: '0.85rem', width: '75%', marginTop: '0.6rem' }} />
            <span className="skeleton" style={{ height: '2.5rem', width: '100%', marginTop: '1.5rem' }} />
          </div>
        ))}
      </div>
      <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Loading…</span>
    </div>
  );
}
