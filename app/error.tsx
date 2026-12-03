"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container" aria-labelledby="error-title">
      <div className="status-card" role="alert">
        <div className="status-emoji" aria-hidden="true">
          ⚠️
        </div>
        <h1 id="error-title" className="status-title">
          Something went wrong
        </h1>
        <p id="error-description" className="status-text">
          An unexpected error occurred while loading this page.
        </p>
        <button
          type="button"
          className="primary-btn"
          aria-describedby="error-description"
          onClick={reset}
        >
          Try again
        </button>
      </div>
    </main>
  );
}