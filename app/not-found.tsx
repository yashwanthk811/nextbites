import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24 text-center">
      <div className="max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
          404 - Page not found
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          This bite is missing.
        </h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-300">
          We couldn&apos;t find the page you&apos;re looking for. Head back to
          the recipes and find something delicious.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-md bg-amber-600 px-4 py-2 font-semibold text-white hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          Back to recipes
        </Link>
      </div>
    </main>
  );
}
