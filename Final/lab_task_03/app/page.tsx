import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-blue-50 p-6">
      <div className="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-xl">
        <h1 className="text-3xl font-bold text-blue-900">AIUB Student Portal</h1>
        <p className="mt-3 text-gray-600">Welcome. Choose a service to continue.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/transport"
            className="rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Apply for Transport Pass
          </Link>
          <Link
            href="/techfest"
            className="rounded-lg bg-indigo-600 px-6 py-4 font-semibold text-white transition hover:bg-indigo-700"
          >
            Explore Tech Fest
          </Link>
        </div>
      </div>
    </main>
  );
}
