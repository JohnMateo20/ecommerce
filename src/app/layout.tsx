import type { Metadata } from "next";

import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { OrderProvider } from "@/context/OrderContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { ChristmasProvider } from "@/context/ChristmasContext";
import LayoutContent from "@/components/layout/LayoutContent";



export const metadata: Metadata = {
  title: "NIKOLS - Tienda Online | Fundación NIKOLS",
  description: "Tu tienda online de confianza con los mejores precios en tecnología, electrodomésticos y más. Envío a todo Ecuador.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`bg-gray-50 dark:bg-nikols transition-colors font-sans`}>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <OrderProvider>
                <FavoritesProvider>
                  <ChristmasProvider>
                    <LayoutContent>{children}</LayoutContent>
                  </ChristmasProvider>
                </FavoritesProvider>
              </OrderProvider>
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
