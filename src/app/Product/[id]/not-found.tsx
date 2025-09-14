import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-6">
      <h2 className="text-xl font-semibold mb-2">Product not found</h2>
      <Link href="/Product" className="underline">← Back to products</Link>
    </main>
  );
}
