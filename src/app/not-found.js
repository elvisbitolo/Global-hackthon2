import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="text-center">
        <p className="text-[10rem] font-bold leading-none text-green-600">404</p>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-gray-500">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or
          doesn&apos;t exist.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-700"
          >
            Go Home
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center rounded-lg border border-green-600 px-6 py-3 text-sm font-semibold text-green-600 transition-colors hover:bg-green-50"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
