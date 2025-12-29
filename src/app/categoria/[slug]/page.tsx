import { notFound } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { products, categories } from "@/data/products";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.category === slug);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <a href="/" className="hover:text-red-600">
          Inicio
        </a>
        <span className="mx-2">/</span>
        <span className="text-gray-800 dark:text-white">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
        <p className="text-gray-500">{categoryProducts.length} productos encontrados</p>
      </div>

      {/* Filters and Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex gap-4 flex-wrap">
          <select className="px-4 py-2 border rounded-lg focus:outline-none focus:border-red-500">
            <option value="">Todas las marcas</option>
            {[...new Set(categoryProducts.map((p) => p.brand))].map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
          <select className="px-4 py-2 border rounded-lg focus:outline-none focus:border-red-500">
            <option value="">Rango de precio</option>
            <option value="0-100">$0 - $100</option>
            <option value="100-300">$100 - $300</option>
            <option value="300-500">$300 - $500</option>
            <option value="500+">$500+</option>
          </select>
        </div>
        <div className="md:ml-auto">
          <select className="px-4 py-2 border rounded-lg focus:outline-none focus:border-red-500">
            <option value="featured">Destacados</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="discount">Mayor Descuento</option>
            <option value="rating">Mejor Valorados</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No hay productos en esta categoría
          </p>
          <a
            href="/"
            className="inline-block mt-4 text-red-600 hover:underline"
          >
            Volver al inicio
          </a>
        </div>
      )}
    </div>
  );
}
