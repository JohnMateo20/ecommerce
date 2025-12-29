"use client";

import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

// Filtrar solo los productos navideños
const christmasProducts = products.filter((p) => p.id?.startsWith("nav-"));

export default function ChristmasProducts() {
  return (
    <section className="py-12 px-4 bg-gradient-to-b from-red-900 via-red-800 to-green-900">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="text-4xl">🎄</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ofertas Navideñas
            </h2>
            <span className="text-4xl">🎅</span>
          </div>
          <p className="text-green-200 text-lg">
            ¡Descuentos especiales para esta temporada! 🎁
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {christmasProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Banner */}
        <div className="mt-10 bg-gradient-to-r from-green-800 to-red-800 rounded-2xl p-6 text-center border-4 border-yellow-400">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <span className="text-3xl">🎁</span>
            <span className="text-white text-xl md:text-2xl font-bold">
              ¡Envío GRATIS en compras navideñas mayores a $50!
            </span>
            <span className="text-3xl">🚚</span>
          </div>
          <p className="text-yellow-200 mt-2">
            Válido hasta el 25 de Diciembre ⭐
          </p>
        </div>
      </div>
    </section>
  );
}
