import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";

export default function OfertasPage() {
  const discountedProducts = products
    .filter((p) => p.discount && p.discount > 0)
    .sort((a, b) => (b.discount || 0) - (a.discount || 0));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg p-8 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">🔥 Ofertas Especiales</h1>
        <p className="text-lg text-red-100">
          Los mejores descuentos en productos seleccionados
        </p>
      </div>

      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <a href="/" className="hover:text-red-600">
          Inicio
        </a>
        <span className="mx-2">/</span>
        <span className="text-gray-800 dark:text-white">Ofertas</span>
      </nav>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button className="px-4 py-2 bg-red-600 text-white rounded-lg">
          Todos
        </button>
        <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
          Hasta 20%
        </button>
        <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
          20% - 30%
        </button>
        <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
          Más de 30%
        </button>
      </div>

      {/* Results count */}
      <p className="text-gray-500 mb-6">
        {discountedProducts.length} productos en oferta
      </p>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {discountedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
