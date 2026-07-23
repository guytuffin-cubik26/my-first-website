import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "My First Website",
  description: "A minimal Next.js site.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-200">
          <nav className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-semibold">
              My First Website
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <Link href="/about" className="hover:underline">
                About
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-2xl px-6 py-16">{children}</main>
      </body>
    </html>
  );
}
