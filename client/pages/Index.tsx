import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import type { Product } from "@/lib/products";

export default function Index() {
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

  const featuredProducts = products.slice(0, 6);
  const drinkProducts = products.filter((p) => p.category === "drinks");

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 pt-16 pb-20 md:pt-24 md:pb-32 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="z-10">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-gray-300">
                Adryin's
                <span className="block">In-School Snacks</span>
              </h1>
              <p className="text-lg text-gray-400 mb-8 max-w-lg">
                The ultimate snack destination for students. Premium drinks,
                chips, and candy - all at unbeatable prices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop">
                  <Button
                    size="lg"
                    className="bg-gray-400 hover:bg-gray-300 text-black font-semibold text-lg w-full sm:w-auto"
                  >
                    Shop Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-500 text-gray-300 hover:bg-gray-700 font-semibold text-lg"
                >
                  Browse Collections
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-gray-800">
                <img
                  src="https://images.unsplash.com/photo-1599599810942-b37d7c2b4c4d?w=600&h=600&fit=crop"
                  alt="Snacks and drinks"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Drinks Section */}
      {!loading && (
        <section className="py-16 bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-300 mb-4">
                Popular Drinks
              </h2>
              <p className="text-gray-400 max-w-2xl">
                Refresh yourself with our selection of popular drinks. From Dr
                Pepper to Monster Energy.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {drinkProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Snacks Section */}
      {!loading && (
        <section className="py-16 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-300 mb-4">
                Featured Snacks
              </h2>
              <p className="text-gray-400 max-w-2xl">
                Check out our selection of favorite snacks including chips,
                candy, and more.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link to="/shop">
                <Button
                  size="lg"
                  className="bg-gray-400 hover:bg-gray-300 text-black font-semibold"
                >
                  View All Products
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to stock up?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Browse our complete selection of snacks and drinks. Quality products
            at student prices.
          </p>
          <Link to="/shop">
            <Button
              size="lg"
              className="bg-gray-400 hover:bg-gray-300 text-black font-semibold px-8"
            >
              Shop All Products
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
