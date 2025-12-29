"use client";

import { useState, useEffect } from "react";

export default function RestablecerPage() {
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");

  useEffect(() => {
    const savedEmail = localStorage.getItem("nikols_recovery_email");
    if (savedEmail) {
      setRecoveryEmail(savedEmail);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (newPassword.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (!recoveryEmail) {
      setError("No hay solicitud de recuperación activa. Solicita una nueva.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/ecommerce/api/auth/reset-password.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: recoveryEmail,
          code: code.toUpperCase(),
          newPassword: newPassword,
        }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.removeItem("nikols_recovery_email");
        setSuccess(true);
      } else {
        setError(data.error || "Error al restablecer la contraseña");
      }
    } catch {
      setError("Error de conexión");
    }

    setIsLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-4">
            ¡Contraseña actualizada!
          </h1>
          <p className="text-gray-400 mb-8">
            Tu contraseña ha sido cambiada exitosamente. Ya puedes iniciar sesión.
          </p>
          <a
            href="/ecommerce/cuenta/login/"
            className="block w-full bg-blue-600 text-white py-3 rounded-full font-bold hover:bg-blue-700 transition"
          >
            Iniciar sesión
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            RESTABLECER CONTRASEÑA
          </h1>
          <p className="text-gray-400">
            Ingresa el código que recibiste por correo
          </p>
          {recoveryEmail && (
            <p className="text-sm text-blue-400 mt-2">
              Enviado a: {recoveryEmail}
            </p>
          )}
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Código de recuperación
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              required
              placeholder="XXXXXX"
              maxLength={6}
              className="w-full px-4 py-3 bg-white text-gray-900 rounded-full text-center font-mono text-xl tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Nueva contraseña
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="Mínimo 6 caracteres"
              className="w-full px-4 py-3 bg-white text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Confirmar contraseña
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Repite la contraseña"
              className="w-full px-4 py-3 bg-white text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-full font-bold transition disabled:opacity-50"
          >
            {isLoading ? "GUARDANDO..." : "CAMBIAR CONTRASEÑA"}
          </button>
        </form>

        <div className="mt-6 text-center space-y-3">
          <a
            href="/ecommerce/cuenta/recuperar/"
            className="text-blue-400 hover:underline text-sm block"
          >
            ¿No recibiste el código? Solicitar nuevo
          </a>
          <a
            href="/ecommerce/cuenta/login/"
            className="text-gray-400 hover:underline text-sm block"
          >
            Volver al inicio de sesión
          </a>
        </div>
      </div>
    </div>
  );
}
