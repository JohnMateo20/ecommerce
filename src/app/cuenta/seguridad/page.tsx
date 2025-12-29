"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function SeguridadPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordChanged, setPasswordChanged] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  
  const [sessions, setSessions] = useState([
    { id: 1, device: "Chrome en Windows", location: "Guayaquil, Ecuador", lastActive: "Ahora", current: true },
    { id: 2, device: "Safari en iPhone", location: "Quito, Ecuador", lastActive: "Hace 2 horas", current: false },
    { id: 3, device: "Firefox en MacOS", location: "Cuenca, Ecuador", lastActive: "Hace 1 día", current: false },
  ]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/ecommerce/cuenta/login/");
    }
  }, [user, isLoading, router]);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    
    if (newPassword.length < 8) {
      setPasswordError("La contraseña debe tener al menos 8 caracteres");
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setPasswordError("Las contraseñas no coinciden");
      return;
    }
    
    setPasswordChanged(true);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    
    setTimeout(() => setPasswordChanged(false), 3000);
  };

  const handleEnableTwoFactor = () => {
    if (verificationCode === "123456") {
      setTwoFactorEnabled(true);
      setShowTwoFactorModal(false);
      setVerificationCode("");
    }
  };

  const handleCloseSession = (sessionId: number) => {
    setSessions(sessions.filter(s => s.id !== sessionId));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-nikols py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/ecommerce/" className="hover:text-blue-600">Inicio</Link>
            <span>/</span>
            <Link href="/ecommerce/cuenta/perfil/" className="hover:text-blue-600">Mi Cuenta</Link>
            <span>/</span>
            <span className="text-gray-800 dark:text-white">Seguridad</span>
          </nav>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 flex items-center gap-3">
          <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
          </svg>
          Seguridad de la Cuenta
        </h1>

        <div className="space-y-6">
          {/* Cambiar Contraseña */}
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
              </svg>
              Cambiar Contraseña
            </h2>
            
            {passwordChanged && (
              <div className="mb-4 p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                Contraseña actualizada correctamente
              </div>
            )}

            {passwordError && (
              <div className="mb-4 p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg">
                {passwordError}
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Contraseña actual
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showCurrentPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Nueva contraseña
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showNewPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Mínimo 8 caracteres</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Confirmar nueva contraseña
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
              >
                Actualizar Contraseña
              </button>
            </form>
          </div>

          {/* Verificación en Dos Pasos */}
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${twoFactorEnabled ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-800'}`}>
                  <svg className={`w-6 h-6 ${twoFactorEnabled ? 'text-green-600' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                    Verificación en Dos Pasos
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {twoFactorEnabled 
                      ? "Protección adicional activada" 
                      : "Añade una capa extra de seguridad"}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => twoFactorEnabled ? setTwoFactorEnabled(false) : setShowTwoFactorModal(true)}
                className={`px-4 py-2 rounded-lg font-bold transition ${
                  twoFactorEnabled 
                    ? 'bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400' 
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                {twoFactorEnabled ? "Desactivar" : "Activar"}
              </button>
            </div>

            {twoFactorEnabled && (
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-green-700 dark:text-green-400 text-sm flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  La verificación en dos pasos está activada. Recibirás un código por SMS cada vez que inicies sesión.
                </p>
              </div>
            )}
          </div>

          {/* Sesiones Activas */}
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"/>
              </svg>
              Sesiones Activas
            </h2>
            
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
              Dispositivos donde tu cuenta está conectada
            </p>

            <div className="space-y-3">
              {sessions.map((session) => (
                <div 
                  key={session.id}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    session.current 
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800' 
                      : 'bg-gray-50 dark:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white flex items-center gap-2">
                        {session.device}
                        {session.current && (
                          <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">
                            Actual
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {session.location} • {session.lastActive}
                      </p>
                    </div>
                  </div>
                  
                  {!session.current && (
                    <button
                      onClick={() => handleCloseSession(session.id)}
                      className="px-3 py-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition text-sm font-medium"
                    >
                      Cerrar sesión
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setSessions(sessions.filter(s => s.current))}
              className="mt-4 w-full py-3 border-2 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition"
            >
              Cerrar todas las otras sesiones
            </button>
          </div>

          {/* Historial de Actividad */}
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>
              </svg>
              Actividad Reciente
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 dark:text-white">Inicio de sesión exitoso</p>
                  <p className="text-xs text-gray-500">Hoy, 10:45 AM • Chrome en Windows</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 dark:text-white">Perfil actualizado</p>
                  <p className="text-xs text-gray-500">Ayer, 3:20 PM</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 dark:text-white">Contraseña cambiada</p>
                  <p className="text-xs text-gray-500">Hace 3 días</p>
                </div>
              </div>
            </div>
          </div>

          {/* Volver */}
          <div className="text-center">
            <Link 
              href="/ecommerce/cuenta/perfil/"
              className="text-blue-600 hover:underline font-medium"
            >
              ← Volver a Mi Perfil
            </Link>
          </div>
        </div>
      </div>

      {/* Modal 2FA */}
      {showTwoFactorModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-nikols-dark rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
              Activar Verificación en Dos Pasos
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Enviaremos un código de verificación a tu teléfono: <strong>+593 ** *** **89</strong>
            </p>

            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg mb-4">
              <p className="text-sm text-blue-700 dark:text-blue-400">
                📱 Para esta demo, usa el código: <strong>123456</strong>
              </p>
            </div>

            <input
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Ingresa el código"
              maxLength={6}
              className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg text-center text-2xl tracking-widest bg-white dark:bg-nikols focus:ring-2 focus:ring-blue-500 outline-none dark:text-white mb-4"
            />

            <div className="flex gap-3">
              <button
                onClick={() => setShowTwoFactorModal(false)}
                className="flex-1 py-3 border dark:border-gray-700 rounded-lg font-bold text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleEnableTwoFactor}
                className="flex-1 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
              >
                Verificar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
