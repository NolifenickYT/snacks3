import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";

type Category = "all" | "drinks" | "chips" | "candy";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          setProducts(data.products || []);
        }
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const categories: { value: Category; label: string }[] = [
    { value: "all", label: "All Products" },
    { value: "drinks", label: "Drinks" },
    { value: "chips", label: "Chips" },
    { value: "candy", label: "Candy" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="bg-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Shop All Products
          </h1>
          <p className="text-gray-400 text-lg">
            Browse our complete selection of snacks and drinks
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Filter Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-300 mb-6">
              Filter by Category
            </h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <Button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`${
                    selectedCategory === cat.value
                      ? "bg-gray-400 text-black hover:bg-gray-300"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  {cat.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div>
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">Loading products...</p>
              </div>
            ) : (
              <>
                <p className="text-gray-400 mb-6">
                  Showing {filteredProducts.length} product
                  {filteredProducts.length !== 1 ? "s" : ""}
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-400 text-lg">
                      No products found in this category.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
