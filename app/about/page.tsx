import Link from "next/link";

export default function About() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Мен туралы</h1>
      <p className="text-lg">I am Bek</p>
      <Link href="/" className="text-blue-600 underline">
        ← Басты бетке қайту
      </Link>
    </main>
  );
}