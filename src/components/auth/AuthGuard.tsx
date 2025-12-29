"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { user, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-nikols">
        <div className="text-xl text-white">Cargando...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-nikols px-4">
        <div className="max-w-md w-full bg-white dark:bg-nikols-dark rounded-2xl shadow-2xl p-8 text-center">
          {/* Logo */}
          <div className="mb-6">
            <img 
              src="/ecommerce/logo-claro.png" 
              alt="Fundación NIKOLS" 
              className="h-24 mx-auto dark:hidden"
            />
            <img 
              src="/ecommerce/logo-oscuro.png" 
              alt="Fundación NIKOLS" 
              className="h-24 mx-auto hidden dark:block"
            />
            <p className="text-gray-500 dark:text-gray-400 mt-2">Tienda Online</p>
          </div>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Tu tienda online de confianza con los mejores precios
          </p>

          <div className="space-y-4">
            <a
              href="/ecommerce/cuenta/login/"
              className="block w-full bg-gold text-white py-3 rounded-lg font-bold hover:bg-gold-dark transition"
            >
              Iniciar Sesión
            </a>
            <a
              href="/ecommerce/cuenta/registro/"
              className="block w-full border-2 border-gold text-gold py-3 rounded-lg font-bold hover:bg-gold/10 transition"
            >
              Crear Cuenta
            </a>
          </div>

          <div className="mt-8 pt-6 border-t dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              ¿Por qué crear una cuenta?
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <span>🚚</span>
                <span>Envío gratis</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <span>💰</span>
                <span>Ofertas exclusivas</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <span>📦</span>
                <span>Seguir pedidos</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <span>❤️</span>
                <span>Lista de favoritos</span>
              </div>
            </div>
          </div>

          {/* Fundación */}
          <div className="mt-8 pt-6 border-t dark:border-gray-700">
            <p className="text-xs text-gray-400">
              Una iniciativa de <span className="text-gold font-semibold">Fundación NIKOLS</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
