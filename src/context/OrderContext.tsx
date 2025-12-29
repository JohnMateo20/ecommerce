"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Order, OrderItem, ShippingAddress } from "@/types";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext";

interface OrderContextType {
  orders: Order[];
  currentOrder: Order | null;
  createOrder: (
    shippingAddress: ShippingAddress,
    paymentMethod: string
  ) => Order;
  getOrderById: (orderId: string) => Order | undefined;
  getOrderByInvoice: (invoiceNumber: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

function generateInvoiceNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  return `NK-${year}${month}${day}-${random}`;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const { user } = useAuth();
  const { items, totalPrice, clearCart } = useCart();

  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem("orders");
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (error) {
      console.error("Error loading orders from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    // Solo guardar si hay cambios, permitiendo guardar un array vacío si se limpian
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const createOrder = (
    shippingAddress: ShippingAddress,
    paymentMethod: string
  ): Order => {
    const orderItems: OrderItem[] = items.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.image,
    }));

    const subtotal = totalPrice;
    const shipping = subtotal >= 100 ? 0 : 9.99;
    const tax = subtotal * 0.12; // 12% IVA
    const total = subtotal + shipping + tax;

    const newOrder: Order = {
      id: Date.now().toString(),
      invoiceNumber: generateInvoiceNumber(),
      userId: user?.id || "guest",
      items: orderItems,
      shippingAddress,
      subtotal,
      shipping,
      tax,
      total,
      paymentMethod,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCurrentOrder(newOrder);
    clearCart();

    return newOrder;
  };

  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find((order) => order.id === orderId);
  };

  const getOrderByInvoice = (invoiceNumber: string): Order | undefined => {
    return orders.find((order) => order.invoiceNumber === invoiceNumber);
  };

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status, updatedAt: new Date().toISOString() }
          : order
      )
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        currentOrder,
        createOrder,
        getOrderById,
        getOrderByInvoice,
        updateOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}
