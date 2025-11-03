import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Smartphone, Users, ArrowLeft } from "lucide-react";

import type { Product } from "@/lib/products";

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getTotal } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<
    "online" | "in-person" | null
  >(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [liveProducts, setLiveProducts] = useState<Record<string, Product>>({});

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
      }
    };

    loadLiveProducts();
  }, []);

  const getProductData = (cartItem: (typeof items)[0]) => {
    return liveProducts[cartItem.product.id] || cartItem.product;
  };

  const getLiveTotal = () => {
    return items.reduce((total, item) => {
      const currentProduct = getProductData(item);
      return total + currentProduct.price * item.quantity;
    }, 0);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-900">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-300 mb-4">
              Your cart is empty
            </h1>
            <Link to="/shop">
              <Button className="bg-gray-400 hover:bg-gray-300 text-black">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleVenmoPayment = () => {
    if (!customerName.trim() || !customerEmail.trim()) {
      alert("Please enter your name and email");
      return;
    }
    // Redirect to Venmo with amount
    const amount = getTotal().toFixed(2);
    const venmoUrl = `https://account.venmo.com/pay?recipients=@AdrynSnacks&amount=${amount}`;
    window.location.href = venmoUrl;
  };

  const handleInPersonPayment = async () => {
    if (!customerName.trim() || !customerEmail.trim()) {
      alert("Please enter your name and email");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/send-order-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName,
          customerEmail,
          items: items.map((item) => ({
            name: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
          })),
          total: getTotal(),
          paymentMethod: "in-person",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to place order");
      }

      navigate("/order-confirmation", {
        state: { paymentMethod: "in-person" },
      });
    } catch (error) {
      alert("Error placing order: " + (error as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      <div className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Link
          to="/cart"
          className="flex items-center gap-2 text-gray-400 hover:text-gray-300 font-medium mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <h1 className="text-4xl font-bold text-gray-300 mb-12">
          Complete Your Purchase
        </h1>

        {/* Order Summary */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold text-gray-300 mb-6">
            Order Summary
          </h2>
          <div className="space-y-3 mb-6">
            {items.map((item) => {
              const currentProduct = getProductData(item);
              return (
                <div
                  key={item.product.id}
                  className="flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-gray-300">
                      {currentProduct.name}
                    </p>
                    <p className="text-sm text-gray-400">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-gray-300">
                    ${(currentProduct.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-gray-700 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-300">Total:</span>
              <span className="text-2xl font-bold text-gray-300">
                ${getLiveTotal().toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold text-gray-300 mb-6">
            Your Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-700 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div>
          <h2 className="text-2xl font-bold text-gray-300 mb-6">
            How do you wish to pay?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Venmo Payment Option */}
            <div
              onClick={() => setPaymentMethod("online")}
              className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                paymentMethod === "online"
                  ? "border-gray-400 bg-gray-800"
                  : "border-gray-700 hover:border-gray-600 bg-gray-900"
              }`}
            >
              <div className="flex items-start gap-4">
                <Smartphone className="w-8 h-8 text-gray-400 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-300 mb-2">
                    Venmo Payment
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Pay with Venmo to @AdrynSnacks. Quick and secure.
                  </p>
                  {paymentMethod === "online" && (
                    <Button
                      onClick={handleVenmoPayment}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold"
                    >
                      Pay with Venmo
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* In-Person Payment Option */}
            <div
              onClick={() => setPaymentMethod("in-person")}
              className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                paymentMethod === "in-person"
                  ? "border-gray-400 bg-gray-800"
                  : "border-gray-700 hover:border-gray-600 bg-gray-900"
              }`}
            >
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-gray-400 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-300 mb-2">
                    Pay in Person
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Pay at the school. We'll send you a confirmation.
                  </p>
                  {paymentMethod === "in-person" && (
                    <Button
                      onClick={handleInPersonPayment}
                      disabled={loading}
                      className="w-full bg-gray-400 hover:bg-gray-300 text-black font-semibold"
                    >
                      {loading ? "Processing..." : "Complete Order"}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {!paymentMethod && (
            <p className="text-gray-400 text-center mt-8">
              Select a payment method above to continue
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
