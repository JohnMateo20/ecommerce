"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

export default function CuentaFavoritosPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const { favorites, removeFromFavorites } = useFavorites();
  const { addToCart } = useCart();

  const favoriteProducts = products.filter((p) => favorites.includes(Number(p.id)));

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/ecommerce/cuenta/login/");
    }
  }, [user, isLoading, router]);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(product, 1);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-nikols py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/ecommerce/" className="hover:text-blue-600">Inicio</Link>
            <span>/</span>
            <Link href="/ecommerce/cuenta/perfil/" className="hover:text-blue-600">Mi Cuenta</Link>
            <span>/</span>
            <span className="text-gray-800 dark:text-white">Favoritos</span>
          </nav>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
            <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            Mis Favoritos
            <span className="text-lg font-normal text-gray-500 dark:text-gray-400">
              ({favoriteProducts.length} {favoriteProducts.length === 1 ? 'producto' : 'productos'})
            </span>
          </h1>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-12 text-center">
            <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-red-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              No tienes favoritos aún
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
              Explora nuestros productos y guarda los que más te gusten haciendo clic en el corazón
            </p>
            <Link
              href="/ecommerce/"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition"
            >
              Explorar productos
            </Link>
          </div>
        ) : (
          <>
            {/* Grid de productos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white dark:bg-nikols-dark rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300"
                >
                  {/* Imagen */}
                  <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <Link href={`/ecommerce/producto/${product.slug}/`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    
                    {/* Descuento */}
                    {product.discount && product.discount > 0 && (
                      <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        -{product.discount}%
                      </div>
                    )}

                    {/* Botón eliminar */}
                    <button
                      onClick={() => removeFromFavorites(Number(product.id))}
                      className="absolute top-3 right-3 w-10 h-10 bg-white dark:bg-nikols-dark rounded-full shadow-lg flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/30 transition group/btn"
                      title="Eliminar de favoritos"
                    >
                      <svg className="w-5 h-5 text-red-500 group-hover/btn:scale-110 transition" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <Link href={`/ecommerce/producto/${product.slug}/`}>
                      <h3 className="font-bold text-gray-800 dark:text-white mb-2 line-clamp-2 hover:text-blue-600 transition">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                          </svg>
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">({product.reviews})</span>
                    </div>

                    {/* Precios */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl font-bold text-gray-800 dark:text-white">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Botón agregar */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                      </svg>
                      Agregar al carrito
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Acciones */}
            <div className="mt-8 bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-gray-800 dark:text-white">
                    ¿Quieres agregar todos al carrito?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Agrega todos tus favoritos de una vez
                  </p>
                </div>
                <button
                  onClick={() => {
                    favoriteProducts.forEach(product => handleAddToCart(product));
                  }}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                  </svg>
                  Agregar todos ({favoriteProducts.length})
                </button>
              </div>
            </div>
          </>
        )}

        {/* Volver */}
        <div className="text-center mt-8">
          <Link 
            href="/ecommerce/cuenta/perfil/"
            className="text-blue-600 hover:underline font-medium"
          >
            ← Volver a Mi Perfil
          </Link>
        </div>
      </div>
    </div>
  );
}
