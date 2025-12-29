"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);
  const [showColorPicker, setShowColorPicker] = useState(false);
  
  const hasColors = product.colors && product.colors.length > 0;
  
  const handleAddToCart = () => {
    if (hasColors) {
      addToCart(product, 1, { color: product.colors![selectedColorIndex].name });
    } else {
      addToCart(product);
    }
  };

  return (
    <div className="bg-white dark:bg-nikols-dark rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1">
      <Link
        href={`/producto/${product.slug}/`}
        className="block relative"
      >
        {/* Discount badge */}
        {product.discount && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-red-600 to-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 shadow-lg">
            -{product.discount}%
          </span>
        )}

        {/* Free shipping badge */}
        {product.freeShipping && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 shadow-lg flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            Envío Gratis
          </span>
        )}

        {/* Product image */}
        <div className="relative h-52 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-nikols dark:to-nikols-dark overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>

      <div className="p-4">
        {/* Brand */}
        <p className="text-xs text-gold font-bold uppercase tracking-widest mb-2 opacity-80">
          {product.brand}
        </p>

        {/* Name */}
        <Link href={`/producto/${product.slug}/`}>
          <h3 className="font-bold text-gray-800 dark:text-white hover:text-gold transition line-clamp-2 h-12 text-sm">
            {product.name}
          </h3>
        </Link>

        {/* Rating with stars */}
        <div className="flex items-center gap-2 my-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "text-gold" : "text-gray-300"
                  }`}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2l-2.81 6.63L2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {product.reviews} reseñas
          </span>
        </div>

        {/* Price */}
        <div className="mb-4">
          {product.originalPrice && (
            <p className="text-xs text-gray-400 line-through opacity-70 mb-1">
              ${product.originalPrice.toFixed(2)}
            </p>
          )}
          <p className="text-xl font-bold bg-gradient-to-r from-gold to-yellow-500 bg-clip-text text-transparent">
            ${product.price.toFixed(2)}
          </p>
        </div>

        {/* Add to cart button - shows color picker if available */}
        {hasColors && !showColorPicker && (
          <button
            onClick={() => setShowColorPicker(true)}
            className="w-full bg-gradient-to-r from-nikols to-nikols-dark dark:from-gold dark:to-yellow-500 text-white dark:text-nikols py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 font-bold text-sm flex items-center justify-center gap-2 group/btn"
          >
            <svg
              className="w-4 h-4 group-hover/btn:scale-110 transition-transform"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
            Agregar
          </button>
        )}

        {/* Color picker (if available) */}
        {hasColors && showColorPicker && (
          <div className="mt-3 p-3 bg-gray-50 dark:bg-nikols rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Colores disponibles:</p>
            <div className="flex gap-2 mb-3 flex-wrap">
              {product.colors!.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColorIndex(idx)}
                  className={`px-2 py-1 text-xs rounded transition ${
                    selectedColorIndex === idx
                      ? "bg-nikols text-white dark:bg-gold dark:text-nikols font-bold"
                      : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600"
                  }`}
                >
                  {color.hex && (
                    <span
                      className="inline-block w-3 h-3 rounded-full mr-1 align-middle"
                      style={{ backgroundColor: color.hex }}
                    />
                  )}
                  {color.name}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-bold text-sm"
              >
                ✓ Agregar
              </button>
              <Link
                href={`/producto/${product.slug}/`}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-bold text-sm text-center"
              >
                Ver Detalle
              </Link>
            </div>
          </div>
        )}

        {/* If no colors, show both buttons */}
        {!hasColors && (
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-nikols to-nikols-dark dark:from-gold dark:to-yellow-500 text-white dark:text-nikols py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 font-bold text-sm flex items-center justify-center gap-1 group/btn"
            >
              <svg
                className="w-4 h-4 group-hover/btn:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
              Agregar
            </button>
            <Link
              href={`/producto/${product.slug}/`}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 dark:from-purple-600 dark:to-purple-700 text-white py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 font-bold text-sm flex items-center justify-center gap-1"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              Detalle
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
