"use client";

import { useState, useEffect } from "react";
import Banner from "@/components/ui/Banner";
import CategoryCard from "@/components/ui/CategoryCard";
import ProductCard from "@/components/product/ProductCard";
import ChristmasProducts from "@/components/ui/ChristmasProducts";
import NewYearCountdown from "@/components/ui/NewYearCountdown";
import { products, categories, banners } from "@/data/products";
import { useChristmas } from "@/context/ChristmasContext";

export default function Home() {
  const { isChristmasMode, disableChristmasMode } = useChristmas();
  const featuredProducts = products.filter((p) => p.featured);
  const discountedProducts = products.filter((p) => p.discount && p.discount >= 20);

  return (
    <div className="bg-white dark:bg-[#020617] transition-colors duration-500">
      {/* Christmas Banner */}
      {isChristmasMode && (
        <section className="bg-gradient-to-r from-red-700 via-green-700 to-red-700 py-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/snow.png')]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center justify-center gap-4 text-white">
              <span className="text-2xl animate-bounce">🎄</span>
              <p className="text-lg md:text-xl font-bold text-center tracking-tight">
                ¡FELIZ NAVIDAD! DESCUENTOS ESPECIALES EN TODA LA TIENDA 🎅
              </p>
              <span className="text-2xl animate-bounce">🎁</span>
            </div>
          </div>
        </section>
      )}

      {/* New Year Countdown */}
      <NewYearCountdown onFinish={disableChristmasMode} />

      {/* Hero Banner */}
      <section className="container mx-auto px-4 py-6">
        <Banner banners={banners} />
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6 dark:text-white tracking-tight">Compra por Categoría</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold dark:text-white tracking-tight">Productos Destacados</h2>
          <a href="/ofertas/" className="text-blue-500 hover:text-blue-400 transition-colors font-bold text-sm uppercase tracking-widest">
            Ver todos →
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Christmas Products */}
      {isChristmasMode && <ChristmasProducts />}

      {/* Promo Banner */}
      <section className="relative py-20 my-12 overflow-hidden">
        <div className="absolute inset-0 bg-[#0f172a]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-transparent"></div>
        <div className="container mx-auto px-4 text-center text-white relative z-10">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">
            🎉 OFERTAS ESPECIALES <span className="text-blue-400">NIKOLS</span>
          </h2>
          <p className="text-xl mb-10 text-slate-400 font-medium max-w-2xl mx-auto">
            Aprovecha los mejores precios del año con hasta un 50% de descuento en productos seleccionados.
          </p>
          <a
            href="/ofertas/"
            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95"
          >
            VER OFERTAS
          </a>
        </div>
      </section>

      {/* Best Discounts */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold dark:text-white tracking-tight">🔥 Mejores Descuentos</h2>
          <a href="/ofertas/" className="text-blue-500 hover:text-blue-400 transition-colors font-bold text-sm uppercase tracking-widest">
            Ver todos →
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {discountedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: "🚚", title: "Envío Gratis", desc: "En compras mayores a $100" },
            { icon: "🔒", title: "Pago Seguro", desc: "Tus datos protegidos" },
            { icon: "↩️", title: "Devoluciones", desc: "30 días de garantía" },
            { icon: "💳", title: "Paga a Cuotas", desc: "Hasta 12 meses sin interés" },
          ].map((benefit, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-50 dark:bg-white/5 border border-transparent dark:border-white/5 hover:border-blue-500/30 transition-all group">
              <span className="text-5xl mb-4 group-hover:scale-110 transition-transform">{benefit.icon}</span>
              <h3 className="font-black dark:text-white mb-2 tracking-tight">{benefit.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
