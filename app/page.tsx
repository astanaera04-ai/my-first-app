import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Сәлем, әлем!</h1>
      <p className="text-lg">Бұл менің  Next.js сайтым 🚀</p>
      <Link href="/about" className="text-blue-600 underline">
        Мен туралы →
      </Link>
    </main>
  );
}