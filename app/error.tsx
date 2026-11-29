"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main>
      <div>
        <h1>Something went wrong.</h1>
        <p>Please try again.</p>
        <button
          type="button"
          onClick={reset}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
