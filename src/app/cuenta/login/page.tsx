"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    usernameOrEmail: "",
    password: "",
    remember: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const success = await login(formData.usernameOrEmail, formData.password);

    setIsLoading(false);

    if (success) {
      window.location.href = "/ecommerce/";
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-nikols px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-nikols-dark p-10 rounded-2xl shadow-2xl border border-gray-800">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <div className="relative w-48 h-20 mb-2">
            <Image
              src="/ecommerce/logo-oscuro.png"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <p className="text-gray-400 text-sm mb-6">Tienda Online</p>

          <p className="text-center text-gray-300 text-sm mb-2">
            Tu tienda online de confianza con los mejores precios
          </p>

          <h2 className="mt-4 text-center text-2xl font-bold text-white uppercase tracking-wider">
            Iniciar sesión
          </h2>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-500/50 text-red-200 p-3 rounded-md text-sm text-center">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative group">
              <input
                id="usernameOrEmail"
                name="usernameOrEmail"
                type="text"
                required
                value={formData.usernameOrEmail}
                onChange={handleChange}
                className="appearance-none relative block w-full px-4 py-3 bg-gray-800/50 border border-gray-700 placeholder-gray-500 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent sm:text-sm transition-all"
                placeholder="Correo electrónico o usuario"
              />
            </div>
            <div className="relative group">
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none relative block w-full px-4 py-3 bg-gray-800/50 border border-gray-700 placeholder-gray-500 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent sm:text-sm transition-all"
                placeholder="Introduce tu contraseña"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember"
                type="checkbox"
                checked={formData.remember}
                onChange={handleChange}
                className="h-4 w-4 text-gold focus:ring-gold border-gray-700 rounded bg-gray-800"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                Recordarme
              </label>
            </div>

            <div className="text-sm">
              <Link href="/cuenta/recuperar" className="font-medium text-gold hover:text-accent-light transition-colors">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="group relative flex justify-center w-full py-3 px-6 border border-transparent text-sm font-bold rounded-lg text-white bg-gold hover:bg-gold-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold transition-all shadow-lg shadow-gold/20 disabled:bg-gray-600"
            >
              {isLoading ? "Cargando..." : "INICIAR SESIÓN"}
            </button>

            <Link
              href="/cuenta/registro"
              className="block w-full text-center py-3 px-6 border-2 border-gold text-gold text-sm font-bold rounded-lg hover:bg-gold/10 transition-all"
            >
              CREAR CUENTA
            </Link>
          </div>

          {/* Beneficios */}
          <div className="mt-8 pt-6 border-t border-gray-800">
            <p className="text-xs text-gray-500 text-center mb-4 uppercase tracking-widest">
              ¿Por qué crear una cuenta?
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-2 text-gray-400">
                <span>🚚</span>
                <span>Envío gratis</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span>💰</span>
                <span>Ofertas exclusivas</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span>📦</span>
                <span>Seguir pedidos</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span>❤️</span>
                <span>Lista de favoritos</span>
              </div>
            </div>
          </div>

          <div className="text-center pt-6 border-t border-gray-800">
            <p className="text-[10px] text-gray-500">
              Una iniciativa de <span className="text-gold font-semibold">Fundación NIKOLS</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
