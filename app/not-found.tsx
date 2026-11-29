import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <div>
        <p>404 - Page not found</p>
        <h1>This bite is missing.</h1>
        <p>Head back to the recipes and find something delicious.</p>
        <Link
          href="/"
        >
          Back to recipes
        </Link>
      </div>
    </main>
  );
}
