import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-nikols-dark text-white mt-12 relative">
      {/* Yellow vertical feedback bar */}
      <a 
        href="/ecommerce/contacto/"
        className="hidden lg:flex fixed left-0 top-1/3 w-14 bg-gradient-to-b from-yellow-400 via-gold to-yellow-500 rounded-r-3xl shadow-2xl z-40 hover:w-16 transition-all duration-300 cursor-pointer group"
      >
        <div className="h-72 flex items-center justify-center w-full">
          <p className="text-nikols-dark font-bold text-sm text-center transform -rotate-90 whitespace-nowrap origin-center group-hover:scale-110 transition-transform">
            CUÉNTENOS LO QUE PIENSA
          </p>
        </div>
      </a>

      {/* Main content */}
      <div>
        {/* Social Media Section */}
        <div className="text-center py-8 border-b border-gray-700">
          <h3 className="text-lg font-bold mb-6 text-white">
            ¡SÍGUENOS EN NUESTRAS REDES SOCIALES!
          </h3>
          <div className="flex gap-4 justify-center items-center flex-wrap px-4">
            {/* Facebook */}
            <a
              href="https://facebook.com/fundacionnikols"
              className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300"
              title="Facebook"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            {/* Twitter/X */}
            <a
              href="https://twitter.com/fundacionnikols"
              className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300"
              title="Twitter/X"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.514l-5.106-6.694-5.833 6.694H2.562l7.746-8.973L1.375 2.25h6.714l4.6 6.088 5.253-6.088zM17.002 18.827h1.844L6.98 4.151H5.045l11.957 14.676z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="https://instagram.com/fundacionnikols"
              className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300"
              title="Instagram"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.117.6c-.77.3-1.417.72-2.05 1.35-.63.633-1.05 1.28-1.35 2.05-.27.717-.471 1.586-.53 2.864C.013 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.53 2.864.3.77.72 1.417 1.35 2.05.633.63 1.28 1.05 2.05 1.35.717.27 1.586.471 2.864.53C8.333 23.987 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.261 2.864-.53.77-.3 1.417-.72 2.05-1.35.63-.633 1.05-1.28 1.35-2.05.27-.717.471-1.586.53-2.864.058-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.261-2.148-.53-2.864-.3-.77-.72-1.417-1.35-2.05-.633-.63-1.28-1.05-2.05-1.35-.717-.27-1.586-.471-2.864-.53C15.667.013 15.26 0 12 0zm0 2.16c3.203 0 3.585.009 4.849.07 1.171.054 1.805.244 2.227.408.56.217.96.477 1.382.896.42.42.679.822.896 1.382.164.422.354 1.056.408 2.227.061 1.264.07 1.645.07 4.849 0 3.203-.009 3.585-.07 4.849-.054 1.171-.244 1.805-.408 2.227-.217.56-.477.96-.896 1.382-.42.42-.822.679-1.382.896-.422.164-1.056.354-2.227.408-1.264.061-1.645.07-4.849.07-3.203 0-3.585-.009-4.849-.07-1.171-.054-1.805-.244-2.227-.408-.56-.217-.96-.477-1.382-.896-.42-.42-.679-.822-.896-1.382-.164-.422-.354-1.056-.408-2.227-.061-1.264-.07-1.645-.07-4.849 0-3.203.009-3.585.07-4.849.054-1.171.244-1.805.408-2.227.217-.56.477-.96.896-1.382.42-.42.822-.679 1.382-.896.422-.164 1.056-.354 2.227-.408 1.264-.061 1.645-.07 4.849-.07z" />
                <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110-2.88 1.44 1.44 0 010 2.88z" />
              </svg>
            </a>
            {/* YouTube */}
            <a
              href="https://youtube.com/@fundacionnikols"
              className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300"
              title="YouTube"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            {/* TikTok */}
            <a
              href="https://tiktok.com/@fundacionnikols"
              className="w-12 h-12 bg-black rounded-full flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300 relative overflow-hidden"
              title="TikTok"
            >
              <svg
                className="w-7 h-7"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path d="M9.37 23.5a7.12 7.12 0 0 1-7.12-7.12 7.12 7.12 0 0 1 7.12-7.13v3.56a3.56 3.56 0 0 0 0 7.13 3.56 3.56 0 0 0 3.56-3.57V.5h3.56a7.12 7.12 0 0 0 7.13 7.12v3.57a10.69 10.69 0 0 1-7.13-2.74v8.05a7.12 7.12 0 0 1-7.12 7z" fill="#25F4EE"/>
                <path d="M10.87 23.5a7.12 7.12 0 0 1-7.12-7.12 7.12 7.12 0 0 1 7.12-7.13v3.56a3.56 3.56 0 0 0 0 7.13 3.56 3.56 0 0 0 3.56-3.57V.5h3.56a7.12 7.12 0 0 0 7.13 7.12v3.57a10.69 10.69 0 0 1-7.13-2.74v8.05a7.12 7.12 0 0 1-7.12 7z" fill="#FE2C55"/>
                <path d="M10.12 23.5a7.12 7.12 0 0 1-7.12-7.12 7.12 7.12 0 0 1 7.12-7.13v3.56a3.56 3.56 0 0 0 0 7.13 3.56 3.56 0 0 0 3.56-3.57V.5h3.56a7.12 7.12 0 0 0 7.13 7.12v3.57a10.69 10.69 0 0 1-7.13-2.74v8.05a7.12 7.12 0 0 1-7.12 7z" fill="white"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Main footer content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <div className="mb-4">
                <img
                  src="/ecommerce/logo-oscuro.png"
                  alt="Fundación NIKOLS"
                  className="h-12"
                />
                <span className="text-xs text-gray-400 block mt-2">
                  Tienda Online
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Tu tienda online de confianza con los mejores precios en
                tecnología, electrodomésticos y más.
              </p>

            </div>

            {/* Customer service */}
            <div>
              <h4 className="font-bold mb-4 text-gold">Atención al Cliente</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link href="/ayuda/" className="hover:text-white transition">
                    Centro de Ayuda
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contacto/"
                    className="hover:text-white transition"
                  >
                    Contáctanos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/devoluciones/"
                    className="hover:text-white transition"
                  >
                    Devoluciones
                  </Link>
                </li>
                <li>
                  <Link href="/envios/" className="hover:text-white transition">
                    Información de Envío
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tiendas/"
                    className="hover:text-white transition"
                  >
                    Nuestras Tiendas
                  </Link>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-bold mb-4 text-gold">Categorías</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link
                    href="/categoria/celulares/"
                    className="hover:text-white transition"
                  >
                    Celulares
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/televisores/"
                    className="hover:text-white transition"
                  >
                    Televisores
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/electrodomesticos/"
                    className="hover:text-white transition"
                  >
                    Electrodomésticos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/computadoras/"
                    className="hover:text-white transition"
                  >
                    Computadoras
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/muebles/"
                    className="hover:text-white transition"
                  >
                    Muebles
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4 text-gold">Contacto</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2 hover:text-gold transition">
                  <svg
                    className="w-5 h-5 text-gold flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span>1800-NIKOLS</span>
                </li>
                <li className="flex items-center gap-2 hover:text-gold transition">
                  <svg
                    className="w-5 h-5 text-gold flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.99 L17.1272231,20.0151496 C17.7550883,19.9045722 18.1272231,19.3866225 18.1272231,18.8686729 L18.1272231,13.5741566 C18.1272231,12.9412307 17.7550883,12.4232811 17.1272231,12.3127027 L4.13399899,9.45286432 C3.34915502,9.34227692 2.40612381,9.4523643 1.77946707,9.98031405 C0.994623095,10.6132399 0.837654326,11.7031128 1.15159189,12.4886 L3.03521743,18.9295929 C3.03521743,19.0866903 3.34915502,19.2437878 3.50612381,19.2437878 L16.6915026,20.0292747 C17.1272231,20.0292747 17.5589513,19.5113251 17.5589513,19.0151496 L17.5589513,13.8312541 C17.5589513,13.3350786 17.1272231,12.8171289 16.6915026,12.4744748 Z" />
                  </svg>
                  <span>WhatsApp: +593 99 999 9999</span>
                </li>
                <li className="flex items-center gap-2 hover:text-gold transition">
                  <svg
                    className="w-5 h-5 text-gold flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>info@fundacionnikols.com</span>
                </li>
                <li className="flex items-center gap-2 hover:text-gold transition">
                  <svg
                    className="w-5 h-5 text-gold flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                  </svg>
                  <span>Lun - Vie: 8:00 - 18:00</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Payment methods */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">Métodos de pago:</p>
              <div className="flex gap-4 items-center flex-wrap">
                <div className="bg-white rounded-lg px-2 py-1">
                  <svg
                    viewBox="0 0 48 32"
                    className="h-6 w-auto"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="48" height="32" rx="2" fill="#1434CB" />
                    <text
                      x="24"
                      y="20"
                      textAnchor="middle"
                      fill="white"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      VISA
                    </text>
                  </svg>
                </div>
                <div className="bg-white rounded-lg px-2 py-1">
                  <svg
                    viewBox="0 0 48 32"
                    className="h-6 w-auto"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="48" height="32" rx="2" fill="#EB001B" />
                    <circle cx="16" cy="16" r="7" fill="#FF5F00" />
                    <circle cx="32" cy="16" r="7" fill="#FFAF00" />
                  </svg>
                </div>
                <div className="bg-blue-600 rounded-lg px-3 py-1">
                  <svg className="h-6 w-8" viewBox="0 0 48 32" fill="none">
                    <rect width="48" height="32" rx="2" fill="#003087" />
                    <text
                      x="24"
                      y="20"
                      textAnchor="middle"
                      fill="#FFC439"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      P
                    </text>
                  </svg>
                </div>
                <div className="bg-white rounded-lg px-3 py-1.5 flex items-center gap-1 shadow-sm">
                  <svg
                    className="h-5 w-5 text-gray-700"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2L2 7v5h2v8h16v-8h2V7L12 2m0 3.27L19 7v1h-2v3h-2V8h-6v3H7V8H5V7l7-1.73z" />
                  </svg>
                  <span className="text-xs font-bold text-gray-700">
                    Transferencia
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-4">
            <p className="text-center text-gray-500 text-xs">
              © 2024 Fundación NIKOLS - Tienda Online. Todos los derechos
              reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
