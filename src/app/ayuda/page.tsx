import Link from "next/link";

export default function AyudaPage() {
  const faqs = [
    {
      question: "¿Cuánto tiempo tarda el envío?",
      answer: "El tiempo de entrega es de 2 a 5 días hábiles dependiendo de tu ubicación. En Guayaquil y Quito la entrega es en 24-48 horas."
    },
    {
      question: "¿Cuáles son los métodos de pago?",
      answer: "Aceptamos tarjetas de crédito/débito (Visa, Mastercard, Diners), transferencias bancarias, depósitos y pago contra entrega en ciudades seleccionadas."
    },
    {
      question: "¿Puedo devolver un producto?",
      answer: "Sí, tienes 15 días desde la recepción para solicitar una devolución. El producto debe estar en su empaque original y sin uso."
    },
    {
      question: "¿Cómo rastreo mi pedido?",
      answer: "Una vez despachado tu pedido, recibirás un correo con el número de guía y el enlace para rastrear tu envío en tiempo real."
    },
    {
      question: "¿Tienen garantía los productos?",
      answer: "Todos nuestros productos tienen garantía del fabricante. El tiempo varía según el producto (de 6 meses a 2 años)."
    },
    {
      question: "¿Cómo contacto a servicio al cliente?",
      answer: "Puedes contactarnos por WhatsApp al +593 99 123 4567, por correo a soporte@nikols.ec o llamando al 1800-NIKOLS."
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-nikols py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-nikols dark:text-white mb-4">
            Centro de Ayuda
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            ¿Tienes alguna pregunta? Estamos aquí para ayudarte
          </p>
        </div>

        {/* Opciones de contacto */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="font-bold text-nikols dark:text-white mb-2">Llámanos</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Lun - Sáb: 8am - 8pm</p>
            <p className="text-gold font-semibold">1800-NIKOLS</p>
          </div>
          
          <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="font-bold text-nikols dark:text-white mb-2">WhatsApp</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Respuesta inmediata</p>
            <p className="text-gold font-semibold">+593 99 123 4567</p>
          </div>
          
          <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl mb-4">✉️</div>
            <h3 className="font-bold text-nikols dark:text-white mb-2">Correo</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Te respondemos en 24h</p>
            <p className="text-gold font-semibold">soporte@nikols.ec</p>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white dark:bg-nikols-dark rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-nikols dark:text-white mb-6">
            Preguntas Frecuentes
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
                <h3 className="font-semibold text-nikols dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Links útiles */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <a href="/ecommerce/envios/" className="bg-white dark:bg-nikols-dark rounded-lg shadow p-4 text-center hover:shadow-lg transition">
            <span className="text-2xl">🚚</span>
            <p className="text-sm mt-2 text-nikols dark:text-white">Envíos</p>
          </a>
          <a href="/ecommerce/devoluciones/" className="bg-white dark:bg-nikols-dark rounded-lg shadow p-4 text-center hover:shadow-lg transition">
            <span className="text-2xl">↩️</span>
            <p className="text-sm mt-2 text-nikols dark:text-white">Devoluciones</p>
          </a>
          <a href="/ecommerce/garantias/" className="bg-white dark:bg-nikols-dark rounded-lg shadow p-4 text-center hover:shadow-lg transition">
            <span className="text-2xl">🛡️</span>
            <p className="text-sm mt-2 text-nikols dark:text-white">Garantías</p>
          </a>
          <a href="/ecommerce/tiendas/" className="bg-white dark:bg-nikols-dark rounded-lg shadow p-4 text-center hover:shadow-lg transition">
            <span className="text-2xl">📍</span>
            <p className="text-sm mt-2 text-nikols dark:text-white">Tiendas</p>
          </a>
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
