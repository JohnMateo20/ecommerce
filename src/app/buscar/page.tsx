"use client";

import { useState, useEffect } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function BuscarPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(products);

  useEffect(() => {
    // Obtener query de la URL
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") || "";
    setQuery(q);
  }, []);

  useEffect(() => {
    if (query.trim() === "") {
      setResults(products);
    } else {
      const filtered = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.description?.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Actualizar URL sin recargar
    window.history.pushState({}, "", `/ecommerce/buscar/?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-nikols-dark py-8">
      <div className="container mx-auto px-4">
        {/* Barra de búsqueda */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar productos..."
                className="w-full px-6 py-4 pr-14 text-lg border-2 border-gray-300 dark:border-gray-700 rounded-full focus:border-blue-500 focus:outline-none dark:bg-nikols dark:text-white"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Resultados */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold dark:text-white">
            {query ? (
              <>
                Resultados para: <span className="text-blue-600">"{query}"</span>
              </>
            ) : (
              "Todos los productos"
            )}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {results.length} producto{results.length !== 1 ? "s" : ""} encontrado{results.length !== 1 ? "s" : ""}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">
              No encontramos productos
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Intenta con otra palabra o revisa las categorías
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
