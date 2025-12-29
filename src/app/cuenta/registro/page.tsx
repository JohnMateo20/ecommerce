"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+593",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const countryCodes = [
    { code: "+593", country: "🇪🇨 Ecuador" },
    { code: "+1", country: "🇺🇸 Estados Unidos" },
    { code: "+52", country: "🇲🇽 México" },
    { code: "+57", country: "🇨🇴 Colombia" },
    { code: "+51", country: "🇵🇪 Perú" },
    { code: "+56", country: "🇨🇱 Chile" },
    { code: "+54", country: "🇦🇷 Argentina" },
    { code: "+58", country: "🇻🇪 Venezuela" },
    { code: "+591", country: "🇧🇴 Bolivia" },
    { code: "+595", country: "🇵🇾 Paraguay" },
    { code: "+598", country: "🇺🇾 Uruguay" },
    { code: "+55", country: "🇧🇷 Brasil" },
    { code: "+507", country: "🇵🇦 Panamá" },
    { code: "+506", country: "🇨🇷 Costa Rica" },
    { code: "+502", country: "🇬🇹 Guatemala" },
    { code: "+503", country: "🇸🇻 El Salvador" },
    { code: "+504", country: "🇭🇳 Honduras" },
    { code: "+505", country: "🇳🇮 Nicaragua" },
    { code: "+34", country: "🇪🇸 España" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.username.length < 4) {
      setError("El nombre de usuario debe tener al menos 4 caracteres");
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      setError("El nombre de usuario solo puede contener letras, números y guion bajo");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (formData.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setIsLoading(true);

    const fullPhone = formData.phone ? `${formData.countryCode} ${formData.phone}` : "";
    
    const result = await register({
      username: formData.username.toLowerCase(),
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
      phone: fullPhone,
    });

    setIsLoading(false);

    if (result.success) {
      window.location.href = "/ecommerce/";
    } else {
      setError(result.error || "Error al crear la cuenta");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-nikols">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <a href="/ecommerce/" className="inline-block">
              <img 
                src="/ecommerce/logo-claro.png" 
                alt="Fundación NIKOLS" 
                className="h-20 mx-auto dark:hidden"
              />
              <img 
                src="/ecommerce/logo-oscuro.png" 
                alt="Fundación NIKOLS" 
                className="h-20 mx-auto hidden dark:block"
              />
            </a>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
              Crear Cuenta
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Únete a la familia NIKOLS
            </p>
          </div>

          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre de usuario */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Nombre de usuario *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Solo letras, números y guion bajo (_)</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Nombre *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Apellido *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Correo electrónico *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Teléfono (opcional)
              </label>
              <div className="flex gap-2">
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  className="w-36 px-2 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white text-sm"
                >
                  {countryCodes.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.country} ({country.code})
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Contraseña *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
              <p className="text-xs text-gray-500 mt-1">Mínimo 6 caracteres</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Confirmar contraseña *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div className="flex items-start">
              <input
                type="checkbox"
                required
                className="mt-1 w-4 h-4 text-gold rounded"
              />
              <label className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                Acepto los{" "}
                <a href="/ecommerce/terminos/" className="text-gold hover:underline">
                  términos y condiciones
                </a>{" "}
                y la{" "}
                <a href="/ecommerce/privacidad/" className="text-gold hover:underline">
                  política de privacidad
                </a>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold text-white py-3 rounded-lg font-bold hover:bg-gold-dark transition disabled:bg-gray-400"
            >
              {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              ¿Ya tienes cuenta?{" "}
              <a
                href="/ecommerce/cuenta/login/"
                className="text-gold font-semibold hover:underline"
              >
                Inicia Sesión
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
