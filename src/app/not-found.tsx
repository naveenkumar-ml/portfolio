import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-5 text-center">
      <p className="font-mono text-xs tracking-wider text-accent uppercase">
        404 — Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-normal text-ink">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-ink-secondary">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </main>
  );
}
