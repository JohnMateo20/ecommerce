"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrderContext";
import { ShippingAddress } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { createOrder } = useOrders();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    zipCode: "",
    paymentMethod: "card",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  const shipping = totalPrice >= 100 ? 0 : 9.99;
  const tax = totalPrice * 0.12;
  const finalTotal = totalPrice + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsProcessing(true);

      // Simular procesamiento de pago
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const shippingAddress: ShippingAddress = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        province: formData.province,
        zipCode: formData.zipCode,
      };

      const order = createOrder(shippingAddress, formData.paymentMethod);
      
      setIsProcessing(false);
      router.push(`/factura/?id=${order.id}`);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold mb-4 dark:text-white">No hay productos en tu carrito</h1>
        <Link
          href="/"
          className="inline-block bg-gold text-white px-8 py-3 rounded-lg font-bold hover:bg-gold-dark transition"
        >
          Ir a Comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 dark:text-white">Checkout</h1>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {["Datos", "Envío", "Pago"].map((label, index) => (
          <div key={label} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step > index + 1
                  ? "bg-green-600 text-white"
                  : step === index + 1
                  ? "bg-gold text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {step > index + 1 ? "✓" : index + 1}
            </div>
            <span
              className={`ml-2 ${
                step >= index + 1 ? "text-gray-800 dark:text-white" : "text-gray-400"
              }`}
            >
              {label}
            </span>
            {index < 2 && (
              <div
                className={`w-16 h-1 mx-4 ${
                  step > index + 1 ? "bg-green-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-nikols rounded-lg shadow p-6">
            {/* Step 1: Contact Info */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-bold mb-6 dark:text-white">Información de Contacto</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">Nombre</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">Apellido</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">Teléfono</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                      placeholder="+593 99 999 9999"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Shipping */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold mb-6 dark:text-white">Dirección de Envío</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                      Dirección
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                      placeholder="Calle, número, edificio, apartamento"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">Ciudad</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                      Provincia
                    </label>
                    <select
                      name="province"
                      value={formData.province}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                    >
                      <option value="">Seleccionar</option>
                      <option value="pichincha">Pichincha</option>
                      <option value="guayas">Guayas</option>
                      <option value="azuay">Azuay</option>
                      <option value="manabi">Manabí</option>
                      <option value="tungurahua">Tungurahua</option>
                      <option value="loja">Loja</option>
                      <option value="esmeraldas">Esmeraldas</option>
                      <option value="imbabura">Imbabura</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                      Código Postal
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold mb-6 dark:text-white">Método de Pago</h2>

                {/* Payment method selection */}
                <div className="space-y-4 mb-6">
                  <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-gold dark:border-gray-600">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={handleInputChange}
                      className="w-5 h-5 text-gold"
                    />
                    <span className="text-2xl">💳</span>
                    <span className="dark:text-white">Tarjeta de crédito/débito</span>
                  </label>
                  <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-gold dark:border-gray-600">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="transfer"
                      checked={formData.paymentMethod === "transfer"}
                      onChange={handleInputChange}
                      className="w-5 h-5 text-gold"
                    />
                    <span className="text-2xl">🏦</span>
                    <span className="dark:text-white">Transferencia bancaria</span>
                  </label>
                  <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-gold dark:border-gray-600">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === "cash"}
                      onChange={handleInputChange}
                      className="w-5 h-5 text-gold"
                    />
                    <span className="text-2xl">💵</span>
                    <span className="dark:text-white">Pago contra entrega</span>
                  </label>
                </div>

                {/* Card details */}
                {formData.paymentMethod === "card" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                        Número de tarjeta
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                        Fecha de expiración
                      </label>
                      <input
                        type="text"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                        placeholder="MM/AA"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 dark:text-gray-300">CVC</label>
                      <input
                        type="text"
                        name="cardCvc"
                        value={formData.cardCvc}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                        placeholder="123"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-nikols-dark transition dark:text-white dark:border-gray-600"
                >
                  ← Anterior
                </button>
              )}
              <button
                type="submit"
                disabled={isProcessing}
                className="ml-auto bg-gold text-white px-8 py-3 rounded-lg font-bold hover:bg-gold-dark transition disabled:opacity-50"
              >
                {isProcessing
                  ? "Procesando..."
                  : step < 3
                  ? "Continuar →"
                  : "Confirmar y Pagar"}
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-nikols rounded-lg shadow p-6 sticky top-32">
            <h2 className="text-xl font-bold mb-4 dark:text-white">Tu Pedido</h2>

            {/* Items */}
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <div className="relative w-16 h-16 bg-gray-100 dark:bg-nikols-dark rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute -top-1 -right-1 bg-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-2 dark:text-white">
                      {item.product.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      ${item.product.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-3 border-t dark:border-gray-700 pt-4">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                <span className="dark:text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Envío</span>
                {shipping === 0 ? (
                  <span className="text-green-600">Gratis</span>
                ) : (
                  <span className="dark:text-white">${shipping.toFixed(2)}</span>
                )}
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">IVA (12%)</span>
                <span className="dark:text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t dark:border-gray-700 pt-3 flex justify-between text-lg font-bold">
                <span className="dark:text-white">Total</span>
                <span className="text-gold">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Security */}
            <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
              🔒 Tus datos están protegidos
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
