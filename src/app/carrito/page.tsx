"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold mb-4">Tu carrito está vacío</h1>
        <p className="text-gray-500 mb-8">
          ¡Agrega algunos productos para comenzar!
        </p>
        <Link
          href="/"
          className="inline-block bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition"
        >
          Ir a Comprar
        </Link>
      </div>
    );
  }

  const shipping = totalPrice >= 100 ? 0 : 9.99;
  const finalTotal = totalPrice + shipping;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Mi Carrito</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b text-sm font-semibold text-gray-500">
              <div className="col-span-6">Producto</div>
              <div className="col-span-2 text-center">Precio</div>
              <div className="col-span-2 text-center">Cantidad</div>
              <div className="col-span-2 text-center">Subtotal</div>
            </div>

            {/* Items */}
            {items.map((item, idx) => (
                <div
                  key={item.product.id + (item.options?.color || '') + idx}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 border-b items-center"
                >
                {/* Product */}
                <div className="md:col-span-6 flex gap-4">
                  <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/producto/${item.product.slug}`}
                        className="font-semibold hover:text-red-600 transition"
                      >
                        {item.product.name}
                      </Link>
                      {item.options?.color && (
                        <span className="text-sm text-gray-500 px-2 py-1 rounded-full border">{item.options.color}</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{item.product.brand}</p>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.options)}
                      className="text-red-600 text-sm hover:underline mt-2"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="md:col-span-2 text-center">
                  <span className="md:hidden text-gray-500">Precio: </span>
                  <span className="font-semibold">
                    ${item.product.price.toFixed(2)}
                  </span>
                </div>

                {/* Quantity */}
                <div className="md:col-span-2 flex items-center justify-center">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1, item.options)
                      }
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-3 py-1">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1, item.options)
                      }
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="md:col-span-2 text-center">
                  <span className="md:hidden text-gray-500">Subtotal: </span>
                  <span className="font-bold text-red-600">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}

            {/* Actions */}
            <div className="p-4 flex justify-between">
              <button
                onClick={clearCart}
                className="text-gray-500 hover:text-red-600 transition"
              >
                Vaciar carrito
              </button>
              <Link href="/" className="text-red-600 hover:underline">
                ← Seguir comprando
              </Link>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-32">
            <h2 className="text-xl font-bold mb-4">Resumen del Pedido</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Envío</span>
                {shipping === 0 ? (
                  <span className="text-green-600">Gratis</span>
                ) : (
                  <span>${shipping.toFixed(2)}</span>
                )}
              </div>
              {shipping > 0 && (
                <p className="text-sm text-gray-400">
                  Agrega ${(100 - totalPrice).toFixed(2)} más para envío gratis
                </p>
              )}
              <div className="border-t pt-3 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-red-600">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Coupon */}
            <div className="mb-6">
              <label className="text-sm text-gray-500 mb-2 block">
                ¿Tienes un cupón?
              </label>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Código de cupón"
                  className="flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:border-red-500"
                />
                <button className="bg-gray-200 px-4 py-2 rounded-r-lg hover:bg-gray-300 transition">
                  Aplicar
                </button>
              </div>
            </div>

            {/* Checkout */}
            <Link
              href="/checkout"
              className="block w-full bg-red-600 text-white text-center py-3 rounded-lg font-bold hover:bg-red-700 transition"
            >
              Proceder al Pago
            </Link>

            {/* Payment methods */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 mb-2">Métodos de pago</p>
              <div className="flex justify-center gap-2 text-2xl">
                💳 🏦 💵
              </div>
            </div>

            {/* Security */}
            <div className="mt-4 text-center text-sm text-gray-500">
              🔒 Compra segura garantizada
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
