import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container" aria-labelledby="not-found-title">
      <div className="status-card">
        <div className="status-emoji" aria-hidden="true">
          🍽️
        </div>
        <h1 id="not-found-title" className="status-title">
          Recipe not found
        </h1>
        <p className="status-text">
          We couldn&apos;t find the page or recipe you were looking for.
        </p>
        <Link href="/" className="primary-btn">
          ← Back to all recipes
        </Link>
      </div>
    </main>
  );
}