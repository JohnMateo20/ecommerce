export default function EnviosPage() {
  const zonas = [
    {
      zona: "Zona 1 - Express",
      ciudades: "Guayaquil, Quito, Cuenca",
      tiempo: "24-48 horas",
      costo: "GRATIS en compras +$50",
      costoNormal: "$3.99"
    },
    {
      zona: "Zona 2 - Principales",
      ciudades: "Manta, Ambato, Machala, Loja, Riobamba, Ibarra",
      tiempo: "2-3 días hábiles",
      costo: "GRATIS en compras +$80",
      costoNormal: "$5.99"
    },
    {
      zona: "Zona 3 - Resto del país",
      ciudades: "Todas las demás ciudades y cantones",
      tiempo: "3-5 días hábiles",
      costo: "GRATIS en compras +$100",
      costoNormal: "$7.99"
    },
    {
      zona: "Zona 4 - Galápagos",
      ciudades: "Islas Galápagos",
      tiempo: "7-10 días hábiles",
      costo: "Consultar",
      costoNormal: "Desde $25.00"
    },
  ];

  const metodos = [
    {
      icono: "🚚",
      nombre: "Envío a domicilio",
      descripcion: "Recibe tu pedido en la puerta de tu casa u oficina"
    },
    {
      icono: "🏪",
      nombre: "Retiro en tienda",
      descripcion: "Retira gratis en cualquiera de nuestras 6 tiendas"
    },
    {
      icono: "📦",
      nombre: "Punto de entrega",
      descripcion: "Recoge en puntos autorizados Servientrega o Tramaco"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-nikols py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-nikols dark:text-white mb-4">
            Información de Envío
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Envíos a todo Ecuador con seguimiento en tiempo real
          </p>
        </div>

        {/* Beneficio destacado */}
        <div className="bg-gold text-white rounded-lg p-8 mb-12 text-center">
          <div className="text-5xl mb-4">🚚</div>
          <h2 className="text-2xl font-bold mb-2">
            ¡ENVÍO GRATIS!
          </h2>
          <p className="text-lg">
            En compras mayores a $50 a las principales ciudades
          </p>
        </div>

        {/* Métodos de envío */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {metodos.map((metodo, index) => (
            <div key={index} className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6 text-center">
              <div className="text-4xl mb-4">{metodo.icono}</div>
              <h3 className="font-bold text-nikols dark:text-white mb-2">{metodo.nombre}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{metodo.descripcion}</p>
            </div>
          ))}
        </div>

        {/* Tabla de zonas */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg overflow-hidden mb-12">
          <div className="p-6 border-b dark:border-gray-700">
            <h2 className="text-2xl font-bold text-nikols dark:text-white">
              Costos y tiempos de entrega
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-nikols">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-nikols dark:text-white">Zona</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-nikols dark:text-white">Ciudades</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-nikols dark:text-white">Tiempo</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-nikols dark:text-white">Costo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {zonas.map((zona, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-nikols dark:text-white">{zona.zona}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">{zona.ciudades}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{zona.tiempo}</td>
                    <td className="px-6 py-4">
                      <span className="text-gold font-semibold">{zona.costo}</span>
                      <br />
                      <span className="text-gray-500 text-sm">Normal: {zona.costoNormal}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Seguimiento */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6">
            📍 Rastreo de tu pedido
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Una vez despachado tu pedido, recibirás un correo con:
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex gap-2">
                  <span className="text-gold">✓</span>
                  Número de guía de seguimiento
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">✓</span>
                  Enlace para rastrear en tiempo real
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">✓</span>
                  Nombre del transportista
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">✓</span>
                  Fecha estimada de entrega
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-nikols rounded-lg p-6">
              <h3 className="font-bold text-nikols dark:text-white mb-3">Nuestros aliados logísticos</h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p>📦 Servientrega</p>
                <p>📦 Tramaco Express</p>
                <p>📦 Urbano Express</p>
                <p>📦 Flota propia NIKOLS</p>
              </div>
            </div>
          </div>
        </div>

        {/* Preguntas frecuentes */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6">
            Preguntas frecuentes sobre envíos
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-nikols dark:text-white mb-2">
                ¿Puedo cambiar la dirección de entrega?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Sí, puedes modificar la dirección antes de que el pedido sea despachado contactándonos por WhatsApp o llamando a servicio al cliente.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-nikols dark:text-white mb-2">
                ¿Qué pasa si no estoy en casa cuando llega el pedido?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                El transportista intentará la entrega hasta 3 veces. También puedes autorizar a otra persona para recibirlo o coordinar un nuevo horario.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-nikols dark:text-white mb-2">
                ¿Hacen envíos los fines de semana?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Los sábados sí hacemos entregas en las principales ciudades. Los domingos no hay entregas, pero puedes retirar en nuestras tiendas.
              </p>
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
