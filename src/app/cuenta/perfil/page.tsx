"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Order } from "@/types";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoading, logout, updateProfile, updateAvatar } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
  });

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/cuenta/login/");
    }
    if (user) {
      setFormData({
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone || "",
      });

      // Load recent orders
      const savedOrders = localStorage.getItem("orders");
      if (savedOrders) {
        const orders: Order[] = JSON.parse(savedOrders);
        const userOrders = orders.filter((o) => o.userId === user.id).slice(0, 3);
        setRecentOrders(userOrders);
      }
    }
  }, [user, isLoading, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        updateAvatar(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-EC", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl dark:text-white">Cargando...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-nikols rounded-lg shadow-lg overflow-hidden mb-6">
          <div className="bg-nikols h-32" />
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 gap-4">
              {/* Avatar */}
              <div className="relative">
                <button
                  onClick={handleAvatarClick}
                  className="relative w-32 h-32 rounded-full border-4 border-white dark:border-nikols overflow-hidden bg-gray-200 dark:bg-nikols-dark hover:opacity-90 transition group"
                >
                  {user.avatar ? (
                    <Image
                      src={user.avatar}
                      alt="Avatar"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl text-gray-400">
                      👤
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <span className="text-white text-sm">📷 Cambiar</span>
                  </div>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>

              <div className="text-center md:text-left flex-1">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  Miembro desde{" "}
                  {new Date(user.createdAt).toLocaleDateString("es-EC", {
                    year: "numeric",
                    month: "long",
                  })}
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 text-gold border border-gold rounded-lg hover:bg-gold/10 transition"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-nikols rounded-lg shadow p-4">
              <nav className="space-y-2">
                <Link
                  href="/cuenta/perfil/"
                  className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gold/10 text-gold"
                >
                  <span>👤</span>
                  <span>Mi Perfil</span>
                </Link>
                <Link
                  href="/cuenta/pedidos/"
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-nikols-dark text-gray-700 dark:text-gray-300 transition"
                >
                  <span>📦</span>
                  <span>Mis Pedidos</span>
                </Link>
                <Link
                  href="/cuenta/direcciones/"
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-nikols-dark text-gray-700 dark:text-gray-300 transition"
                >
                  <span>📍</span>
                  <span>Direcciones</span>
                </Link>
                <Link
                  href="/cuenta/favoritos/"
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-nikols-dark text-gray-700 dark:text-gray-300 transition"
                >
                  <span>❤️</span>
                  <span>Favoritos</span>
                </Link>
                <Link
                  href="/cuenta/seguridad/"
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-nikols-dark text-gray-700 dark:text-gray-300 transition"
                >
                  <span>🔒</span>
                  <span>Seguridad</span>
                </Link>
              </nav>
            </div>
          </div>

          {/* Main content */}
          <div className="md:col-span-2">
            <div className="bg-white dark:bg-nikols rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Información Personal
                </h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-gold hover:underline"
                  >
                    Editar
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Nombre
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Apellido
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gold dark:bg-nikols-dark dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div className="flex gap-4">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-gold text-white rounded-lg hover:bg-gold-dark transition"
                    >
                      Guardar
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-nikols-dark transition dark:text-white dark:border-gray-600"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Nombre
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {user.firstName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Apellido
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {user.lastName}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Correo electrónico
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Teléfono
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.phone || "No especificado"}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Recent Orders */}
            <div className="bg-white dark:bg-nikols rounded-lg shadow p-6 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Pedidos Recientes
                </h2>
                <Link href="/cuenta/pedidos/" className="text-gold hover:underline">
                  Ver todos
                </Link>
              </div>

              {recentOrders.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <span className="text-4xl block mb-2">📦</span>
                  <p>No tienes pedidos todavía</p>
                  <Link
                    href="/"
                    className="inline-block mt-4 text-gold hover:underline"
                  >
                    Empezar a comprar
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-nikols-dark rounded-lg"
                    >
                      <div>
                        <p className="font-semibold text-gold">{order.invoiceNumber}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(order.createdAt)} · {order.items.length} productos
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-nikols dark:text-white">
                          ${order.total.toFixed(2)}
                        </p>
                        <Link
                          href={`/factura/?id=${order.id}`}
                          className="text-sm text-gold hover:underline"
                        >
                          Ver factura →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
