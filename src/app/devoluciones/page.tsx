export default function DevolucionesPage() {
  const pasos = [
    {
      numero: "1",
      titulo: "Solicita la devolución",
      descripcion: "Ingresa a tu cuenta, ve a 'Mis Pedidos' y selecciona el producto que deseas devolver. También puedes contactarnos por WhatsApp."
    },
    {
      numero: "2",
      titulo: "Empaca el producto",
      descripcion: "Coloca el producto en su empaque original con todos los accesorios, manuales y etiquetas. Incluye la factura."
    },
    {
      numero: "3",
      titulo: "Envía o entrega",
      descripcion: "Puedes llevar el producto a cualquiera de nuestras tiendas o coordinar el retiro a domicilio (sin costo adicional)."
    },
    {
      numero: "4",
      titulo: "Recibe tu reembolso",
      descripcion: "Una vez recibido y verificado el producto, procesamos tu reembolso en 3-5 días hábiles al mismo método de pago."
    },
  ];

  const motivos = [
    { icono: "📦", titulo: "Producto defectuoso", descripcion: "Si el producto llegó dañado o no funciona correctamente" },
    { icono: "❌", titulo: "Producto incorrecto", descripcion: "Si recibiste un producto diferente al que ordenaste" },
    { icono: "😕", titulo: "No cumple expectativas", descripcion: "Si el producto no es lo que esperabas (aplican condiciones)" },
    { icono: "🔄", titulo: "Cambio de opinión", descripcion: "Si simplemente cambiaste de opinión (aplican condiciones)" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-nikols py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-nikols dark:text-white mb-4">
            Política de Devoluciones
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Tu satisfacción es nuestra prioridad. Si no estás conforme, te devolvemos tu dinero.
          </p>
        </div>

        {/* Garantía destacada */}
        <div className="bg-gold/10 border-2 border-gold rounded-lg p-8 mb-12 text-center">
          <div className="text-5xl mb-4">🛡️</div>
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-2">
            15 días de garantía de satisfacción
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Tienes 15 días desde la recepción de tu pedido para solicitar una devolución
          </p>
        </div>

        {/* Pasos */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-8 text-center">
            ¿Cómo hacer una devolución?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pasos.map((paso) => (
              <div key={paso.numero} className="flex gap-4">
                <div className="w-10 h-10 bg-gold text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {paso.numero}
                </div>
                <div>
                  <h3 className="font-bold text-nikols dark:text-white">{paso.titulo}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{paso.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Motivos de devolución */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6 text-center">
            Motivos de devolución aceptados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {motivos.map((motivo, index) => (
              <div key={index} className="flex gap-4 p-4 bg-gray-50 dark:bg-nikols rounded-lg">
                <div className="text-3xl">{motivo.icono}</div>
                <div>
                  <h3 className="font-bold text-nikols dark:text-white">{motivo.titulo}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{motivo.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Condiciones */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6">
            Condiciones importantes
          </h2>
          <ul className="space-y-3 text-gray-600 dark:text-gray-400">
            <li className="flex gap-2">
              <span className="text-gold">✓</span>
              El producto debe estar en su empaque original, sin uso y con todas las etiquetas
            </li>
            <li className="flex gap-2">
              <span className="text-gold">✓</span>
              Debe incluir todos los accesorios, manuales y documentación original
            </li>
            <li className="flex gap-2">
              <span className="text-gold">✓</span>
              La solicitud debe realizarse dentro de los 15 días posteriores a la recepción
            </li>
            <li className="flex gap-2">
              <span className="text-gold">✓</span>
              Debes presentar la factura o comprobante de compra
            </li>
            <li className="flex gap-2">
              <span className="text-red-500">✗</span>
              No aplica para productos de higiene personal, ropa interior o artículos personalizados
            </li>
            <li className="flex gap-2">
              <span className="text-red-500">✗</span>
              No aplica para productos con daños causados por mal uso
            </li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="bg-nikols dark:bg-nikols-dark rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">¿Necesitas ayuda con tu devolución?</h2>
          <p className="mb-6 text-gray-300">Nuestro equipo está listo para asistirte</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/ecommerce/contacto/" className="bg-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-gold-dark transition">
              Contáctanos
            </a>
            <a href="https://wa.me/593991234567" target="_blank" className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition">
              WhatsApp
            </a>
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
