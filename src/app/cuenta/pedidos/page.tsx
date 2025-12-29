"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Order } from "@/types";

export default function OrdersPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/cuenta/login/");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      const allOrders: Order[] = JSON.parse(savedOrders);
      const userOrders = user
        ? allOrders.filter((o) => o.userId === user.id)
        : allOrders;
      setOrders(userOrders);
    }
  }, [user]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-EC", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status: Order["status"]) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      processing: "bg-blue-100 text-blue-800",
      shipped: "bg-purple-100 text-purple-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return colors[status];
  };

  const getStatusText = (status: Order["status"]) => {
    const statusMap = {
      pending: "Pendiente",
      processing: "Procesando",
      shipped: "Enviado",
      delivered: "Entregado",
      cancelled: "Cancelado",
    };
    return statusMap[status];
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-nikols dark:text-white">
              Mis Pedidos
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Historial de tus compras y facturas
            </p>
          </div>
          <Link
            href="/cuenta/perfil/"
            className="text-gold hover:underline"
          >
            ← Volver al perfil
          </Link>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="bg-white dark:bg-nikols rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              No tienes pedidos aún
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              ¡Empieza a comprar y tus pedidos aparecerán aquí!
            </p>
            <Link
              href="/"
              className="inline-block bg-gold text-white px-6 py-3 rounded-lg font-bold hover:bg-gold-dark transition"
            >
              Ir a la tienda
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-nikols rounded-lg shadow overflow-hidden"
              >
                {/* Order Header */}
                <div className="bg-gray-50 dark:bg-nikols-dark p-4 border-b dark:border-gray-700">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Pedido
                        </p>
                        <p className="font-bold text-gold">{order.invoiceNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Fecha
                        </p>
                        <p className="font-semibold text-gray-800 dark:text-white">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Total
                        </p>
                        <p className="font-bold text-nikols dark:text-gold">
                          ${order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-4">
                  <div className="flex flex-wrap gap-4 mb-4">
                    {order.items.slice(0, 4).map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 bg-gray-50 dark:bg-nikols-dark p-2 rounded"
                      >
                        <div className="w-12 h-12 bg-gray-200 rounded overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800 dark:text-white line-clamp-1">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            x{item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="flex items-center justify-center bg-gray-100 dark:bg-nikols-dark px-4 rounded">
                        <span className="text-sm text-gray-500">
                          +{order.items.length - 4} más
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/factura/?id=${order.id}`}
                      className="flex items-center gap-2 bg-gold text-white px-4 py-2 rounded-lg hover:bg-gold-dark transition text-sm font-semibold"
                    >
                      📄 Ver Factura
                    </Link>
                    <button
                      onClick={() => {
                        window.open(`/factura/?id=${order.id}`, "_blank");
                      }}
                      className="flex items-center gap-2 border border-gold text-gold px-4 py-2 rounded-lg hover:bg-gold/10 transition text-sm font-semibold"
                    >
                      🖨️ Imprimir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
