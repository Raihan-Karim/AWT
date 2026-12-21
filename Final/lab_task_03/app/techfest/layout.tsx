
import Link from "next/link";

export default function TechFestLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50">

      <nav className="bg-slate-900 px-6 py-4 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

          <Link
            href="/techfest"
            className="text-2xl font-bold text-white"
          >
            AIUB Tech Fest 2026
          </Link>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <Link
              href="/techfest"
              className="transition hover:text-sky-400"
            >
              Home
            </Link>

            <Link
              href="/techfest/events"
              className="transition hover:text-sky-400"
            >
              Events
            </Link>

            <Link
              href="/techfest/register"
              className="transition hover:text-sky-400"
            >
              Register
            </Link>
          </div>

        </div>
      </nav>

      <main>{children}</main>

      <footer className="mt-16 bg-slate-900 px-6 py-6 text-center text-sm text-gray-300">
        © 2026 AIUB Tech Fest. All Rights Reserved.
      </footer>

    </div>
  );
}
