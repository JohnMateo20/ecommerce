"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AuthGuard from "@/components/auth/AuthGuard";
import SnowEffect from "@/components/ui/SnowEffect";
import ChristmasLights from "@/components/ui/ChristmasLights";
import { useChristmas } from "@/context/ChristmasContext";

interface LayoutContentProps {
  children: React.ReactNode;
}

export default function LayoutContent({ children }: LayoutContentProps) {
  const pathname = usePathname();

  const isLoginPage = pathname?.includes("/cuenta/login");
  const isRegisterPage = pathname?.includes("/cuenta/registro");
  const isRecuperarPage = pathname?.includes("/cuenta/recuperar");
  const isRestablecerPage = pathname?.includes("/cuenta/restablecer");
  const isPublicPath =
    isLoginPage || isRegisterPage || isRecuperarPage || isRestablecerPage;

  const { isChristmasMode } = useChristmas();

  if (isPublicPath) {
    return (
      <>
        {isChristmasMode && (
          <div className="print:hidden">
            <SnowEffect />
          </div>
        )}
        <main className="min-h-screen print:min-h-0 print:h-auto">
          {children}
        </main>
      </>
    );
  }

  return (
    <AuthGuard>
      {isChristmasMode && (
        <div className="print:hidden">
          <SnowEffect />
          <ChristmasLights />
        </div>
      )}
      <div className="print:hidden">
        <Header />
      </div>
      <main className="min-h-screen pt-6 print:min-h-0 print:pt-0 print:h-auto">
        {children}
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </AuthGuard>
  );
}
