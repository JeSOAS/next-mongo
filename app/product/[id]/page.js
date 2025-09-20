export default async function Home({ params }) {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";
  const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ""; // e.g. "/next-mongo"

  const url = (path) => {
    const p = path.startsWith("/") ? path : `/${path}`;
    return (API_BASE || BASE_PATH) + p;
  };

  // Fetch product by ID
  const res = await fetch(url(`/product/${params.id}`), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch product ${params.id}`);
  }

  const product = await res.json();

  return (
    <div className="m-4">
      <h1>Product</h1>
      <p className="font-bold text-xl text-blue-800">{product.name}</p>
      <p>{product.description}</p>
      <p>{product.price} Baht</p>
      <p>Category: {product.category?.name ?? "Uncategorized"}</p>
    </div>
  );
}
