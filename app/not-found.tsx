import type { Metadata } from "next";
import Link from "next/link";
import { site } from "./data";

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 py-20 sm:px-8">
      <p className="font-mono text-sm text-muted">
        GET <span className="text-accent">404</span>
      </p>
      <h1 className="display mt-4 max-w-3xl text-[clamp(2.5rem,7vw,5rem)] font-bold">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        The link may be out of date, or the address may have a typo. Everything
        I&apos;ve built is on the home page.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-lg bg-accent px-5 py-3 font-medium text-accent-ink transition-opacity hover:opacity-90"
        >
          Go to the home page
        </Link>
        <a
          href={`mailto:${site.email}`}
          className="rounded-lg border border-line px-5 py-3 font-medium transition-colors hover:border-accent"
        >
          Email me
        </a>
      </div>
    </main>
  );
}
