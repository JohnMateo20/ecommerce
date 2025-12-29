"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";

interface ProductPageClientProps {
  slug: string;
}

export default function ProductPageClient({ slug }: ProductPageClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const { addToCart } = useCart();
  const mainImageRef = useRef<HTMLDivElement | null>(null);
  const buyButtonRef = useRef<HTMLAnchorElement | null>(null);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4 dark:text-white">Producto no encontrado</h1>
        <a href="/" className="text-red-600 hover:underline">
          Volver al inicio
        </a>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    const selectedColor = product.colors?.[selectedColorIndex]?.name;
    addToCart(product, quantity, selectedColor ? { color: selectedColor } : undefined);
    // Animación: fly-to-cart
    try {
      const imgSrc = product.colors?.[selectedColorIndex]?.image || product.images[selectedImage] || product.image;
      const img = document.createElement("img");
      img.src = imgSrc;
      img.style.position = "fixed";
      img.style.width = "120px";
      img.style.height = "120px";
      img.style.objectFit = "cover";
      img.style.zIndex = "9999";
      img.style.borderRadius = "12px";

      const startRect = mainImageRef.current?.getBoundingClientRect();
      const cartBtn = document.querySelector('a[href="/carrito/"]');
      const endRect = cartBtn ? (cartBtn as HTMLElement).getBoundingClientRect() : { left: window.innerWidth - 60, top: 20, width: 40, height: 40 } as DOMRect;

      if (startRect) {
        img.style.left = `${startRect.left + startRect.width / 2 - 60}px`;
        img.style.top = `${startRect.top + startRect.height / 2 - 60}px`;
      } else {
        img.style.left = `20px`;
        img.style.top = `20px`;
      }

      document.body.appendChild(img);

      // Force reflow
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      img.offsetWidth;

      img.style.transition = "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms";
      const translateX = endRect.left + (endRect.width || 0) / 2 - (startRect ? (startRect.left + startRect.width / 2) : 0);
      const translateY = endRect.top + (endRect.height || 0) / 2 - (startRect ? (startRect.top + startRect.height / 2) : 0);
      img.style.transform = `translate(${translateX}px, ${translateY}px) scale(0.15)`;
      img.style.opacity = "0.6";

      // pulso en icono del carrito
      if (cartBtn) {
        (cartBtn as HTMLElement).classList.add("animate-pulse-fast");
        setTimeout(() => (cartBtn as HTMLElement).classList.remove("animate-pulse-fast"), 800);
      }

      setTimeout(() => {
        img.remove();
      }, 800);
    } catch (e) {
      // silencioso, no bloquear la acción
      console.error(e);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link href="/" className="hover:text-red-600">
          Inicio
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/categoria/${product.category}/`} className="hover:text-red-600 capitalize">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800 dark:text-white">{product.name}</span>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div>
          <div ref={mainImageRef} className="relative h-96 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden mb-4">
            <Image
              src={product.colors?.[selectedColorIndex]?.image || product.images[selectedImage] || product.image}
              alt={product.name}
              fill
              className="object-contain"
            />
            {product.discount && (
              <span className="absolute top-4 left-4 bg-red-600 text-white text-lg font-bold px-3 py-1 rounded">
                -{product.discount}%
              </span>
            )}
          </div>
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">Color:</span>
              <div className="flex gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    aria-label={`Seleccionar color ${c.name}`}
                    onClick={() => setSelectedColorIndex(i)}
                    className={`w-8 h-8 rounded-full border-2 ${selectedColorIndex === i ? 'ring-2 ring-red-600' : 'border-gray-200 dark:border-gray-700'}`}
                    style={{ background: c.hex || '#fff' }}
                  />
                ))}
              </div>
            </div>
          )}
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 ${selectedImage === index
                    ? "border-red-600"
                    : "border-gray-200 dark:border-gray-700"
                    }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
            {product.brand}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold mb-4 dark:text-white">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i}>
                  {i < Math.floor(product.rating) ? "★" : "☆"}
                </span>
              ))}
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              {product.rating} ({product.reviews} reseñas)
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            {product.originalPrice && (
              <p className="text-lg text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </p>
            )}
            <p className="text-4xl font-bold text-red-600">
              ${product.price.toFixed(2)}
            </p>
            {product.discount && (
              <p className="text-green-600 font-semibold">
                Ahorras ${(product.originalPrice! - product.price).toFixed(2)}
              </p>
            )}
          </div>

          {/* Badges */}
          <div className="flex gap-2 mb-6">
            {product.freeShipping && (
              <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                🚚 Envío Gratis
              </span>
            )}
            {product.stock > 0 ? (
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                ✓ En Stock ({product.stock} disponibles)
              </span>
            ) : (
              <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-3 py-1 rounded-full text-sm">
                ✗ Agotado
              </span>
            )}
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex gap-4 mb-6">
            <div className="flex items-center border dark:border-gray-700 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-xl hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
              >
                -
              </button>
              <span className="px-4 py-2 font-semibold dark:text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="px-4 py-2 text-xl hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-bold disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              🛒 Agregar al Carrito
            </button>
          </div>

          {/* Buy Now */}
          <Link
            href="/checkout/"
            onClick={(e) => {
              handleAddToCart();
              // animación de confirmación en el botón
              const btn = buyButtonRef.current;
              if (btn) {
                btn.classList.add("ring-2", "ring-green-400");
                setTimeout(() => btn.classList.remove("ring-2", "ring-green-400"), 700);
              }
            }}
            ref={buyButtonRef}
            className="block w-full bg-gray-900 dark:bg-gray-700 text-white text-center py-3 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition font-bold mb-6"
          >
            Comprar Ahora
          </Link>

          {/* Description */}
          <div className="border-t dark:border-gray-700 pt-6">
            <h3 className="font-bold mb-2 dark:text-white">Descripción</h3>
            <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6 dark:text-white">Productos Relacionados</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
