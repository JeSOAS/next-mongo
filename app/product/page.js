"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";

export default function Home() {
  // Build API root safely for subpath hosting
  const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";          // e.g. "/next-mongo"
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || `${BASE_PATH}/api`;
  const api = (path) => `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;

  const { register, handleSubmit, reset } = useForm();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  async function fetchProducts() {
    const res = await fetch(api("/product"), { cache: "no-store" });
    const data = await res.json();
    setProducts(data || []);
  }

  async function fetchCategories() {
    const res = await fetch(api("/category"), { cache: "no-store" });
    const data = await res.json();
    setCategories(data || []);
  }

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  async function createProduct(formData) {
    await fetch(api("/product"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    reset();
    fetchProducts();
  }

  const deleteById = (id) => async () => {
    if (!confirm("Are you sure?")) return;
    await fetch(api(`/product/${id}`), { method: "DELETE" });
    fetchProducts();
  };

  return (
    <div className="flex flex-row gap-4">
      {/* Create product */}
      <div className="flex-1 w-64 ">
        <form onSubmit={handleSubmit(createProduct)}>
          <div className="grid grid-cols-2 gap-4 m-4 w-1/2">
            <div>Code:</div>
            <div>
              <input
                type="text"
                {...register("code", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div>Name:</div>
            <div>
              <input
                type="text"
                {...register("name", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div>Description:</div>
            <div>
              <textarea
                {...register("description", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div>Price:</div>
            <div>
              <input
                type="number"
                step="any"
                {...register("price", { required: true })}
                className="border border-black w-full"
              />
            </div>

            <div>Category:</div>
            <div>
              <select
                {...register("category", { required: true })}
                className="border border-black w-full"
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <input
                type="submit"
                value="Add"
                className="bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
              />
            </div>
          </div>
        </form>
      </div>

      {/* List products */}
      <div className="border m-4 bg-slate-300 flex-1 w-64">
        <h1 className="text-2xl">Products ({products.length})</h1>
        <ul className="list-disc ml-8">
          {products.map((p) => (
            <li key={p._id}>
              <button className="border border-black p-1/2" onClick={deleteById(p._id)}>
                ❌
              </button>{" "}
              {/* Next will auto-prepend basePath for Link hrefs */}
              <Link href={`/product/${p._id}`} className="font-bold">
                {p.name}
              </Link>{" "}
              - {p.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
