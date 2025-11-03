import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<"in-person" | "online">(
    "in-person",
  );

  useEffect(() => {
    const state = (navigate as any).state;
    if (state?.paymentMethod) {
      setPaymentMethod(state.paymentMethod);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      <div className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-300 mb-4">
            Order Confirmed!
          </h1>

          {paymentMethod === "in-person" ? (
            <div className="bg-green-900 border border-green-700 rounded-lg p-6 mb-8">
              <p className="text-green-200 text-lg mb-4">
                Your order has been placed successfully.
              </p>
              <p className="text-green-300 mb-2">
                A confirmation email has been sent to you with your order
                details.
              </p>
              <p className="text-green-300 mb-4">
                Staff members have also been notified of your order.
              </p>
              <p className="text-green-200 font-semibold">
                You can pay for your order in person at the school.
              </p>
            </div>
          ) : (
            <div className="bg-blue-900 border border-blue-700 rounded-lg p-6 mb-8">
              <p className="text-blue-200 text-lg mb-4">
                Redirecting you to Stripe for payment...
              </p>
              <p className="text-blue-300">
                A confirmation email has been sent to you with your order
                details.
              </p>
            </div>
          )}

          <div className="space-y-3">
            <Link to="/">
              <Button className="w-full bg-gray-400 hover:bg-gray-300 text-black font-semibold py-6">
                Back to Home
              </Button>
            </Link>
            <Link to="/shop">
              <Button
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-800 py-6"
              >
                Continue Shopping
              </Button>
            </Link>
          </div>

          <p className="text-gray-400 text-sm mt-8">
            Thank you for choosing Adryin's Snacks!
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
