import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid-bg flex min-h-screen flex-col items-center justify-center bg-hero-radial px-6 text-center">
      <p className="eyebrow justify-center">Error 404</p>
      <h1 className="font-display text-6xl font-bold text-white md:text-7xl">
        <span className="text-gradient">404</span>
      </h1>
      <p className="mt-4 max-w-md text-slate-400">
        This page doesn&apos;t exist  -  but your next great insight might be one
        scroll away.
      </p>
      <Link href="/" className="btn-primary mt-8">
         BACK TO HOME
      </Link>
    </main>
  );
}

