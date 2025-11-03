import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, ShoppingCart, Plus, Minus } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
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

  const product = products.find((p) => p.id === id);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-900">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-400 text-lg">Loading product...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-900">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-300 mb-4">
              Product not found
            </h1>
            <Link to="/shop">
              <Button className="bg-gray-400 hover:bg-gray-300 text-black">
                Back to Shop
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleQuantityChange = (value: number) => {
    if (value > 0) {
      setQuantity(value);
    }
  };

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/shop"
          className="flex items-center gap-2 text-gray-400 hover:text-gray-300 font-medium mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="bg-gray-800 rounded-lg overflow-hidden h-96 md:h-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div>
              <p className="text-sm text-gray-500 uppercase font-semibold mb-2">
                {product.category}
              </p>
              <h1 className="text-4xl font-bold text-gray-300 mb-4">
                {product.name}
              </h1>

              <div className="text-3xl font-bold text-gray-300 mb-6">
                ${product.price.toFixed(2)}
              </div>

              <p className="text-gray-400 text-lg mb-8">{product.details}</p>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-8">
                <label className="font-semibold text-gray-300">Quantity:</label>
                <div className="flex items-center border border-gray-600 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="p-2 hover:bg-gray-800 transition"
                  >
                    <Minus className="w-4 h-4 text-gray-400" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) =>
                      handleQuantityChange(parseInt(e.target.value) || 1)
                    }
                    className="w-16 text-center border-l border-r border-gray-600 py-2 text-gray-300 bg-gray-800 focus:outline-none"
                  />
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="p-2 hover:bg-gray-800 transition"
                  >
                    <Plus className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="w-full bg-gray-400 hover:bg-gray-300 text-black font-semibold text-lg py-6"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {added ? "Added to Cart!" : "Add to Cart"}
              </Button>

              {/* Additional Info */}
              <div className="mt-12 border-t border-gray-700 pt-8">
                <h3 className="text-lg font-semibold text-gray-300 mb-4">
                  Features
                </h3>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    Premium quality product
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    Student-friendly prices
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    Always in stock
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-gray-300 mb-8">
                Related Products
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedProducts.map((p) => (
                  <Link key={p.id} to={`/product/${p.id}`}>
                    <div className="border border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer bg-gray-900">
                      <div className="bg-gray-800 h-40 overflow-hidden">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-gray-300 mb-2">
                          {p.name}
                        </h3>
                        <p className="text-2xl font-bold text-gray-300">
                          ${p.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
