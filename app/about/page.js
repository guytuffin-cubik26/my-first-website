export const metadata = {
  title: "About | My First Website",
};

export default function About() {
  return (
    <div>
      <h1 className="text-4xl font-bold tracking-tight">About</h1>
      <p className="mt-4 text-lg text-gray-600">
        A couple of pages, a bit of Tailwind, and not much else.
      </p>
      <p className="mt-4 text-gray-600">
        Edit <code className="rounded bg-gray-100 px-1 py-0.5 text-sm">app/about/page.js</code> to
        change this text.
      </p>
    </div>
  );
}
