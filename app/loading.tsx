export default function Loading() {
  return (
    <main className="container">
      <div
        className="status-card"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <h1 className="status-title">Loading recipes…</h1>
        <p className="status-text">Preparing your next bite.</p>
      </div>
    </main>
  );
}