// src/app/Product/[id]/page.tsx
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number };
};

async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
     next: { revalidate: 60 },
  });
  if (!res.ok) return null;  
  return res.json();
}

 export async function generateMetadata({ params }: { params: { id: string } }) {
  const p = await getProduct(params.id);
  return {
    title: p ? `${p.title} | Product` : "Product not found",
  };
}

export default async function ProductDetails({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);

  if (!product) { 
    return (
      <main className="p-6 max-w-5xl mx-auto">
        <p className="mb-4">Product not found.</p>
        <Link href="/Product" className="underline">← Back to products</Link>
      </main>
    );
  }

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <Link href="/Product" className="text-sm underline mb-4 inline-block">
        ← Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border rounded-xl p-6 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <div className="text-gray-500 text-sm mb-4">{product.category}</div>

          <div className="text-3xl font-extrabold mb-4">${product.price}</div>

          {product.rating && (
            <div className="text-sm mb-4">
              ⭐ {product.rating.rate} ({product.rating.count} reviews)
            </div>
          )}

          <p className="leading-7">{product.description}</p>
        </div>
      </div>
    </main>
  );
}
