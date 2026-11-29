"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24 text-center">
      <div className="max-w-lg">
        <h1 className="text-3xl font-bold tracking-tight">
          We couldn&apos;t load this recipe.
        </h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-300">
          Please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex rounded-md bg-amber-600 px-4 py-2 font-semibold text-white hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
