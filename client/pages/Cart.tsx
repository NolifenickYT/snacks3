import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import type { Product } from "@/lib/products";

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, getTotal } = useCart();
  const [liveProducts, setLiveProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLiveProducts = async () => {
      try {
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          const productsMap: Record<string, Product> = {};
          (data.products || []).forEach((product: Product) => {
            productsMap[product.id] = product;
          });
          setLiveProducts(productsMap);
        }
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadLiveProducts();
  }, []);

  const handleCheckout = () => {
    navigate("/checkout");
  };

  const getProductData = (cartItem: (typeof items)[0]) => {
    return liveProducts[cartItem.product.id] || cartItem.product;
  };

  const getLiveTotal = () => {
    return items.reduce((total, item) => {
      const currentProduct = getProductData(item);
      return total + currentProduct.price * item.quantity;
    }, 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-4xl font-bold text-gray-300 mb-12">
          Shopping Cart
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg mb-6">Your cart is empty</p>
            <Link to="/shop">
              <Button className="bg-gray-400 hover:bg-gray-300 text-black font-semibold">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {items.map((item) => {
                  const currentProduct = getProductData(item);
                  return (
                    <div
                      key={item.product.id}
                      className="border border-gray-700 rounded-lg p-6 flex gap-4 bg-gray-800"
                    >
                      <div className="w-24 h-24 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={currentProduct.image}
                          alt={currentProduct.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-bold text-gray-300 hover:text-gray-100 text-lg mb-2 block"
                        >
                          {currentProduct.name}
                        </Link>
                        <p className="text-gray-400 text-sm mb-3">
                          ${currentProduct.price.toFixed(2)} each
                        </p>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="p-1 hover:bg-gray-700 rounded transition"
                          >
                            <Minus className="w-4 h-4 text-gray-400" />
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(
                                item.product.id,
                                parseInt(e.target.value) || 1,
                              )
                            }
                            className="w-12 text-center border border-gray-600 rounded py-1 text-gray-300 bg-gray-700 focus:outline-none"
                          />
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="p-1 hover:bg-gray-700 rounded transition"
                          >
                            <Plus className="w-4 h-4 text-gray-400" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="ml-auto p-2 hover:bg-red-900 rounded transition"
                          >
                            <Trash2 className="w-5 h-5 text-red-600" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-gray-300 text-lg">
                          ${(currentProduct.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-gray-400 text-sm">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-1">
              <div className="border border-gray-700 rounded-lg p-6 sticky top-20 bg-gray-800">
                <h2 className="text-2xl font-bold text-gray-300 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>${getLiveTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-gray-700 pt-4 flex justify-between">
                    <span className="font-bold text-gray-300 text-lg">
                      Total
                    </span>
                    <span className="font-bold text-gray-300 text-lg">
                      ${getLiveTotal().toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full bg-gray-400 hover:bg-gray-300 text-black font-semibold py-6 mb-3"
                >
                  Proceed to Checkout
                </Button>

                <Link to="/shop" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    Continue Shopping
                  </Button>
                </Link>

                {items.length > 0 && (
                  <p className="text-center text-gray-400 text-sm mt-4">
                    {items.reduce((total, item) => total + item.quantity, 0)}{" "}
                    item
                    {items.reduce((total, item) => total + item.quantity, 0) !==
                    1
                      ? "s"
                      : ""}{" "}
                    in cart
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
