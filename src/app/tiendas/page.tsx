export default function TiendasPage() {
  const tiendas = [
    {
      ciudad: "Guayaquil",
      nombre: "NIKOLS Mall del Sol",
      direccion: "Av. Joaquín Orrantia y Juan Tanca Marengo, Local 215",
      telefono: "(04) 123-4567",
      horario: "Lun - Dom: 10:00 - 21:00",
      imagen: "🏬"
    },
    {
      ciudad: "Guayaquil",
      nombre: "NIKOLS San Marino",
      direccion: "Av. Francisco de Orellana, C.C. San Marino, Local 45",
      telefono: "(04) 234-5678",
      horario: "Lun - Dom: 10:00 - 21:00",
      imagen: "🏬"
    },
    {
      ciudad: "Quito",
      nombre: "NIKOLS Quicentro",
      direccion: "Av. Naciones Unidas y 6 de Diciembre, Local 301",
      telefono: "(02) 345-6789",
      horario: "Lun - Dom: 10:00 - 21:00",
      imagen: "🏬"
    },
    {
      ciudad: "Quito",
      nombre: "NIKOLS El Recreo",
      direccion: "Av. Maldonado S15-372, C.C. El Recreo, Local 156",
      telefono: "(02) 456-7890",
      horario: "Lun - Dom: 09:00 - 20:00",
      imagen: "🏬"
    },
    {
      ciudad: "Cuenca",
      nombre: "NIKOLS Mall del Río",
      direccion: "Av. Felipe II, C.C. Mall del Río, Local 78",
      telefono: "(07) 567-8901",
      horario: "Lun - Sáb: 10:00 - 20:00 | Dom: 11:00 - 19:00",
      imagen: "🏬"
    },
    {
      ciudad: "Manta",
      nombre: "NIKOLS Paseo Shopping",
      direccion: "Av. 4 de Noviembre, Paseo Shopping, Local 23",
      telefono: "(05) 678-9012",
      horario: "Lun - Dom: 10:00 - 21:00",
      imagen: "🏬"
    },
  ];

  const ciudades = [...new Set(tiendas.map(t => t.ciudad))];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-nikols py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-nikols dark:text-white mb-4">
            Nuestras Tiendas
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Visítanos en cualquiera de nuestras tiendas a nivel nacional
          </p>
        </div>

        {/* Mapa de cobertura */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6 text-center">
            🇪🇨 Presencia Nacional
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4">
              <div className="text-3xl font-bold text-gold">6</div>
              <div className="text-gray-600 dark:text-gray-400">Tiendas</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-gold">4</div>
              <div className="text-gray-600 dark:text-gray-400">Ciudades</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-gold">24</div>
              <div className="text-gray-600 dark:text-gray-400">Provincias con envío</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-gold">10+</div>
              <div className="text-gray-600 dark:text-gray-400">Años de experiencia</div>
            </div>
          </div>
        </div>

        {/* Tiendas por ciudad */}
        {ciudades.map((ciudad) => (
          <div key={ciudad} className="mb-10">
            <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6 flex items-center gap-2">
              📍 {ciudad}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tiendas
                .filter((t) => t.ciudad === ciudad)
                .map((tienda, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6 hover:shadow-xl transition"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-5xl">{tienda.imagen}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-nikols dark:text-white text-lg">
                          {tienda.nombre}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                          📍 {tienda.direccion}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                          📞 {tienda.telefono}
                        </p>
                        <p className="text-gold text-sm mt-2 font-medium">
                          🕐 {tienda.horario}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 bg-gold text-white py-2 rounded-lg text-sm font-semibold hover:bg-gold-dark transition">
                        Cómo llegar
                      </button>
                      <button className="flex-1 border border-gold text-gold py-2 rounded-lg text-sm font-semibold hover:bg-gold/10 transition">
                        Llamar
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}

        {/* Beneficios de comprar en tienda */}
        <div className="bg-gold/10 rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6 text-center">
            Beneficios de comprar en tienda
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">👀</div>
              <h3 className="font-semibold text-nikols dark:text-white">Ve el producto</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Antes de comprarlo</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🎁</div>
              <h3 className="font-semibold text-nikols dark:text-white">Llévalo hoy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Sin esperar envío</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">👨‍💼</div>
              <h3 className="font-semibold text-nikols dark:text-white">Asesoría experta</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Personal capacitado</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">💳</div>
              <h3 className="font-semibold text-nikols dark:text-white">Más formas de pago</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Efectivo y tarjetas</p>
            </div>
          </div>
        </div>

        {/* Volver */}
        <div className="text-center mt-8">
          <a href="/ecommerce/" className="text-gold hover:underline">
            ← Volver a la tienda
          </a>
        </div>
      </div>
    </div>
  );
}
