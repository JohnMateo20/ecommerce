import Link from "next/link";

export default function RecuperarCuentaPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-100 relative z-20">
        <div className="flex flex-col items-center">
          {/* Logo del proyecto */}
          <div className="relative w-32 h-12 mb-4 flex justify-center items-center">
            <img
              src="/ecommerce/logo-oscuro.png"
              alt="Logo"
              className="object-contain max-h-full max-w-full"
            />
          </div>

          <h2 className="mt-2 text-center text-2xl font-medium text-gray-900">
            Recuperación de la cuenta
          </h2>
          <p className="mt-2 text-center text-base text-gray-600">
            Para proteger tu cuenta, queremos verificar que eres tú quien está intentando iniciar sesión
          </p>

          {/* Email del usuario (simulado) */}
          <div className="mt-4 flex items-center justify-center space-x-2 border border-gray-200 rounded-full px-4 py-1 bg-gray-50">
            <div className="w-5 h-5 rounded-full bg-gray-400 flex items-center justify-center text-white text-xs">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm text-gray-600 font-medium">usuario@ejemplo.com</span>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <div>
            <label htmlFor="security-answer" className="block text-base font-medium text-gray-900 mb-2">
              Responde a la pregunta de seguridad.
            </label>
            <p className="text-gray-600 mb-4">¿Quién es tu mejor amigo/a?</p>
            <div className="relative group">
              <input
                id="security-answer"
                name="answer"
                type="text"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm transition-colors"
                placeholder="Introduce la respuesta"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-8 pt-4">
            <button
              type="button"
              className="text-sm font-medium text-blue-600 hover:text-blue-500 hover:bg-blue-50 px-4 py-2 rounded transition-colors"
            >
              Probar otra manera
            </button>
            <button
              type="submit"
              className="group relative flex justify-center py-2 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
