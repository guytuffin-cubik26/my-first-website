import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold tracking-tight">Cubiks Website</h1>
      <p className="mt-4 text-lg text-gray-600">
        This is a minimal Next.js site styled with Tailwind CSS.
      </p>
      <Link
        href="/about"
        className="mt-8 inline-block rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
      >
        Learn more
      </Link>
    </div>
  );
}
