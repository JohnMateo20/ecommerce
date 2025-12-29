"use client";

import { useFavorites } from "@/context/FavoritesContext";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function FavoritosPage() {
  const { favorites } = useFavorites();
  
  const favoriteProducts = products.filter((p) => favorites.includes(Number(p.id)));

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-nikols-dark py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold dark:text-white flex items-center gap-3">
            <span className="text-red-500">❤️</span>
            Mis Favoritos
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            {favorites.length} producto{favorites.length !== 1 ? "s" : ""} guardado{favorites.length !== 1 ? "s" : ""}
          </p>
        </div>

        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-nikols rounded-2xl">
            <div className="text-6xl mb-4">💔</div>
            <h2 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">
              No tienes favoritos aún
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Explora nuestros productos y guarda los que más te gusten
            </p>
            <a
              href="/ecommerce/"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition"
            >
              Ver productos
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
