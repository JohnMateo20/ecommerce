"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useFavorites } from "@/context/FavoritesContext";
import { categories } from "@/data/products";

export default function Header() {
  const { totalItems } = useCart();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { totalFavorites } = useFavorites();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [deliveryMethod, setDeliveryMethod] = useState("Selecciona el método de entrega");
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [deliveryStep, setDeliveryStep] = useState<"select" | "domicilio" | "tienda">("select");
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-nikols-dark shadow-md">
      {/* Main header */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between gap-6">
          {/* Left: Logo + Categories Menu */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 group">
              <div className="transform group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/ecommerce/logo-claro.png"
                  alt="Fundación NIKOLS"
                  className="h-10 dark:hidden"
                />
                <img
                  src="/ecommerce/logo-oscuro.png"
                  alt="Fundación NIKOLS"
                  className="h-10 hidden dark:block"
                />
              </div>
            </Link>

            {/* Categories Menu Button - Desktop */}
            <div className="hidden lg:flex items-center relative group">
              <button className="flex items-center gap-2 px-4 py-2 hover:text-gray-600 dark:hover:text-gray-400 transition font-bold text-gray-800 dark:text-white text-sm">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                </svg>
                Categorías
              </button>

              {/* Dropdown menu */}
              <div className="absolute left-0 top-full mt-0 w-56 bg-white dark:bg-nikols-dark shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 py-2">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/categoria/${category.slug}/`}
                    onClick={() => setActiveCategory(category.slug)}
                    className={`block px-6 py-3 hover:bg-gray-100 dark:hover:bg-nikols transition text-sm ${activeCategory === category.slug
                        ? "text-blue-600 font-bold bg-gray-50 dark:bg-nikols-dark"
                        : "text-gray-700 dark:text-gray-300"
                      }`}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Center: Search bar */}
          <div className="flex-1 max-w-3xl hidden md:block">
            <form action="/buscar/" method="get" className="relative">
              <input
                type="text"
                name="q"
                placeholder="Tenemos lo que buscas"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-3 border-2 border-gray-300 dark:border-gray-700 rounded-full focus:border-blue-500 focus:outline-none dark:bg-nikols dark:text-white transition-all duration-300 placeholder-gray-500 text-base"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-4 md:gap-5">
            {/* Favorites */}
            <Link href="/favoritos/" className="relative p-2 hover:text-blue-600 transition text-gray-700 dark:text-gray-300 hidden md:flex">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 bg-blue-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalFavorites}
              </span>
            </Link>

            {/* User Menu */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="p-2 hover:text-blue-600 transition text-gray-700 dark:text-gray-300 flex items-center gap-1"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                <svg className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </button>
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-nikols-dark rounded-xl shadow-xl border dark:border-gray-700 z-50 overflow-hidden">
                  {user ? (
                    <>
                      <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                        <p className="font-bold text-gray-800 dark:text-white">{user.firstName} {user.lastName}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                      <Link href="/cuenta/perfil/" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                        Mi Perfil
                      </Link>
                      <Link href="/cuenta/pedidos/" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" /></svg>
                        Mis Pedidos
                      </Link>
                      <Link href="/favoritos/" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                        Favoritos
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href="/cuenta/login/" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v14z" /></svg>
                        Iniciar Sesión
                      </Link>
                      <Link href="/cuenta/registro/" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                        Crear Cuenta
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 hover:text-blue-600 transition text-gray-700 dark:text-gray-300 hidden md:flex"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>

            {/* User profile */}
            <Link
              href={user ? "/cuenta/perfil/" : "/cuenta/login/"}
              className="p-2 hover:text-blue-600 transition text-gray-700 dark:text-gray-300 hidden md:flex"
              title={user ? "Mi Perfil" : "Iniciar sesión"}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
            </Link>

            {/* Shopping cart - BLUE BUTTON */}
            <Link
              href="/carrito/"
              className="relative p-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition flex items-center justify-center shadow-md hover:shadow-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-blue-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-nikols-dark rounded-full transition text-gray-700 dark:text-gray-300"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="mt-3 md:hidden">
          <form className="relative">
            <input
              type="text"
              placeholder="Tenemos lo que buscas"
              className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-full focus:border-blue-500 focus:outline-none dark:bg-nikols dark:text-white"
            />
            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-all duration-300 shadow-md"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      {/* Categories nav - Desktop RED BAR */}
      <nav className="bg-red-600 border-t-2 border-red-700 hidden md:block">
        <div className="px-4">
          <ul className="flex items-center justify-between py-2.5 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-0">
              <li>
                <Link
                  href="/ofertas/"
                  className="inline-flex items-center px-5 py-2 text-white font-bold hover:bg-red-700 transition-all duration-300 whitespace-nowrap border-r border-red-700"
                >
                  Ofertas
                </Link>
              </li>
              {categories.slice(0, 5).map((category, index) => (
                <li
                  key={category.id}
                  className={`${index < 4 ? "border-r border-red-700" : ""}`}
                >
                  <Link
                    href={`/categoria/${category.slug}/`}
                    onClick={() => setActiveCategory(category.slug)}
                    className={`block px-5 py-2 text-white font-medium hover:bg-red-700 transition-all duration-300 whitespace-nowrap ${activeCategory === category.slug ? "bg-red-700" : ""
                      }`}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </div>
            <li className="border-l border-red-700">
              <button
                onClick={() => { setShowDeliveryModal(true); setDeliveryStep("select"); }}
                className="flex items-center gap-2 px-5 py-2 text-white font-bold hover:bg-red-700 transition-all duration-300 whitespace-nowrap"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                </svg>
                {deliveryMethod}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-nikols-dark border-t dark:border-gray-700 shadow-xl">
          <nav className="px-4 py-6 space-y-4">
            {/* User section for mobile */}
            <div className="border-b dark:border-gray-700 pb-4 mb-4">
              {user ? (
                <Link
                  href="/cuenta/perfil/"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-nikols-dark transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-blue-500">
                    {user.avatar ? (
                      <Image
                        src={user.avatar}
                        alt="Avatar"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white font-bold">
                        {user.firstName?.charAt(0) || "U"}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 dark:text-white">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Ver perfil
                    </p>
                  </div>
                </Link>
              ) : (
                <div className="flex gap-3">
                  <Link
                    href="/cuenta/login/"
                    className="flex-1 text-center py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Ingresar
                  </Link>
                  <Link
                    href="/cuenta/registro/"
                    className="flex-1 text-center py-3 border-2 border-blue-500 text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Registrarse
                  </Link>
                </div>
              )}
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 px-3 uppercase">
                Comprar
              </h3>
              <Link
                href="/ofertas/"
                className="block px-4 py-3 text-white bg-red-600 font-bold rounded-lg hover:bg-red-700 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Ofertas
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/categoria/${category.slug}/`}
                  onClick={() => {
                    setActiveCategory(category.slug);
                    setIsMenuOpen(false);
                  }}
                  className={`block px-4 py-3 rounded-lg transition ${activeCategory === category.slug
                      ? "bg-blue-500 text-white font-bold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-nikols-dark"
                    }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>

            {/* Help & Support */}
            <div className="border-t dark:border-gray-700 pt-4 space-y-2">
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 px-3 uppercase">
                Ayuda
              </h3>
              <Link
                href="/ayuda/"
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-nikols-dark rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Centro de Ayuda
              </Link>
              <Link
                href="/tiendas/"
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-nikols-dark rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Nuestras Tiendas
              </Link>
              <Link
                href="/devoluciones/"
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-nikols-dark rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Devoluciones
              </Link>
              <Link
                href="/contacto/"
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-nikols-dark rounded-lg transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </Link>
            </div>

            {/* Theme toggle for mobile */}
            <div className="border-t dark:border-gray-700 pt-4">
              <button
                onClick={() => {
                  toggleTheme();
                  setIsMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-nikols-dark rounded-lg transition font-bold"
              >
                <span className="text-xl">
                  {theme === "light" ? "🌙" : "☀️"}
                </span>
                <span>{theme === "light" ? "Modo Oscuro" : "Modo Claro"}</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Modal de método de entrega */}
      {showDeliveryModal && (
        <div
          className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4"
          onClick={() => setShowDeliveryModal(false)}
        >
          <div
            className="bg-white dark:bg-nikols-dark rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del modal */}
            <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                {deliveryStep === "select" && "¿Cómo quieres recibir tu pedido?"}
                {deliveryStep === "domicilio" && "Envío a domicilio"}
                {deliveryStep === "tienda" && "Retiro en tienda"}
              </h2>
              <button
                onClick={() => setShowDeliveryModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Contenido del modal */}
            <div className="p-6">
              {deliveryStep === "select" && (
                <div className="space-y-4">
                  <button
                    onClick={() => setDeliveryStep("domicilio")}
                    className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition group"
                  >
                    <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                      <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                      </svg>
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-bold text-gray-800 dark:text-white text-lg">Envío a domicilio</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Recibe tu pedido en la puerta de tu casa</p>
                    </div>
                    <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    </svg>
                  </button>

                  <button
                    onClick={() => setDeliveryStep("tienda")}
                    className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition group"
                  >
                    <div className="w-14 h-14 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                      <svg className="w-7 h-7 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-bold text-gray-800 dark:text-white text-lg">Retiro en tienda</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Sin costo de envío - Retira cuando quieras</p>
                    </div>
                    <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    </svg>
                  </button>
                </div>
              )}

              {deliveryStep === "domicilio" && (
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4z" />
                      </svg>
                      <span className="font-bold text-blue-800 dark:text-blue-300">Envío estándar</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Entrega en 3-5 días hábiles</p>
                  </div>

                  <div className="space-y-3">
                    <label className="block">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Ciudad</span>
                      <input type="text" placeholder="Ej: Quito, Guayaquil..." className="w-full mt-1 px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white" />
                    </label>
                    <label className="block">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Dirección</span>
                      <input type="text" placeholder="Calle, número, referencias..." className="w-full mt-1 px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white" />
                    </label>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={() => setDeliveryStep("select")}
                      className="flex-1 px-4 py-3 border dark:border-gray-700 rounded-lg font-bold text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      Volver
                    </button>
                    <button
                      onClick={() => { setDeliveryMethod("Envío a domicilio"); setShowDeliveryModal(false); }}
                      className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
                    >
                      Confirmar
                    </button>
                  </div>
                </div>
              )}

              {deliveryStep === "tienda" && (
                <div className="space-y-4">
                  <p className="text-gray-600 dark:text-gray-400">Selecciona la tienda donde retirarás tu pedido:</p>

                  <div className="space-y-3">
                    <label className="flex items-start gap-3 p-4 border-2 dark:border-gray-700 rounded-xl cursor-pointer hover:border-green-500 transition">
                      <input type="radio" name="tienda" className="mt-1" defaultChecked />
                      <div>
                        <p className="font-bold text-gray-800 dark:text-white">NIKOLS - Centro</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Av. Principal 123, Centro Comercial</p>
                        <p className="text-xs text-green-600 mt-1">Abierto: Lun-Sáb 9:00-20:00</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 border-2 dark:border-gray-700 rounded-xl cursor-pointer hover:border-green-500 transition">
                      <input type="radio" name="tienda" className="mt-1" />
                      <div>
                        <p className="font-bold text-gray-800 dark:text-white">NIKOLS - Norte</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Mall del Norte, Local 45</p>
                        <p className="text-xs text-green-600 mt-1">Abierto: Lun-Dom 10:00-21:00</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-4 border-2 dark:border-gray-700 rounded-xl cursor-pointer hover:border-green-500 transition">
                      <input type="radio" name="tienda" className="mt-1" />
                      <div>
                        <p className="font-bold text-gray-800 dark:text-white">NIKOLS - Sur</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Centro Comercial del Sur, Local 12</p>
                        <p className="text-xs text-green-600 mt-1">Abierto: Lun-Sáb 9:00-19:00</p>
                      </div>
                    </label>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={() => setDeliveryStep("select")}
                      className="flex-1 px-4 py-3 border dark:border-gray-700 rounded-lg font-bold text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      Volver
                    </button>
                    <button
                      onClick={() => { setDeliveryMethod("Retiro en tienda"); setShowDeliveryModal(false); }}
                      className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
                    >
                      Confirmar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
