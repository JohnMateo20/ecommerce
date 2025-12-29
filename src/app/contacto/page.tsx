"use client";

import { useState } from "react";

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-nikols py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-nikols dark:text-white mb-4">
            Contáctanos
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Estamos aquí para ayudarte. Escríbenos y te responderemos pronto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulario */}
          <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6">
              Envíanos un mensaje
            </h2>

            {enviado ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-nikols dark:text-white mb-2">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Te responderemos en las próximas 24 horas.
                </p>
                <button
                  onClick={() => setEnviado(false)}
                  className="mt-4 text-gold hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                    />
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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Asunto *
                    </label>
                    <select
                      name="asunto"
                      value={formData.asunto}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                    >
                      <option value="">Selecciona un asunto</option>
                      <option value="consulta">Consulta general</option>
                      <option value="pedido">Sobre mi pedido</option>
                      <option value="devolucion">Devolución</option>
                      <option value="garantia">Garantía</option>
                      <option value="queja">Queja o reclamo</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gold bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold text-white py-3 rounded-lg font-bold hover:bg-gold-dark transition"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>

          {/* Información de contacto */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-nikols dark:text-white text-lg mb-4">
                📍 Oficina Principal
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Av. Francisco de Orellana y Justino Cornejo<br />
                Edificio World Trade Center, Torre A, Piso 12<br />
                Guayaquil, Ecuador
              </p>
            </div>

            <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-nikols dark:text-white text-lg mb-4">
                📞 Teléfonos
              </h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p><strong>Ventas:</strong> 1800-NIKOLS (645657)</p>
                <p><strong>Servicio al cliente:</strong> (04) 123-4567</p>
                <p><strong>WhatsApp:</strong> +593 99 123 4567</p>
              </div>
            </div>

            <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-nikols dark:text-white text-lg mb-4">
                ✉️ Correos
              </h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p><strong>Ventas:</strong> ventas@nikols.ec</p>
                <p><strong>Soporte:</strong> soporte@nikols.ec</p>
                <p><strong>Empresas:</strong> empresas@nikols.ec</p>
              </div>
            </div>

            <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-nikols dark:text-white text-lg mb-4">
                🕐 Horario de atención
              </h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p><strong>Lunes a Viernes:</strong> 8:00 - 20:00</p>
                <p><strong>Sábados:</strong> 9:00 - 18:00</p>
                <p><strong>Domingos:</strong> 10:00 - 16:00</p>
              </div>
            </div>

            <div className="bg-gold/10 rounded-lg p-6">
              <h3 className="font-bold text-nikols dark:text-white text-lg mb-2">
                💬 ¿Necesitas ayuda inmediata?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Escríbenos por WhatsApp y te atenderemos al instante.
              </p>
              <a
                href="https://wa.me/593991234567"
                target="_blank"
                className="inline-block bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
              >
                Abrir WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="/ecommerce/" className="text-gold hover:underline">
            ← Volver a la tienda
          </a>
        </div>
      </div>
    </div>
  );
}
