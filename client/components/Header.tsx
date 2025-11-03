import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-[#5c1a1a] border-b border-gray-600">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-2xl text-gray-300 hover:text-gray-100 transition"
        >
          <div className="w-8 h-8 bg-gray-400 rounded flex items-center justify-center text-black text-xs font-bold">
            AS
          </div>
          <span>Adryin's Snacks</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-gray-300 hover:text-gray-100 font-medium transition"
          >
            Home
          </Link>
          <Link
            to="/shop"
            className="text-gray-300 hover:text-gray-100 font-medium transition"
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="text-gray-300 hover:text-gray-100 font-medium transition"
          >
            About
          </Link>
          <Link
            to="/terms"
            className="text-gray-300 hover:text-gray-100 font-medium transition"
          >
            Terms
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/cart">
            <Button
              size="icon"
              variant="ghost"
              className="relative hover:bg-[#7a2424]"
            >
              <ShoppingCart className="w-5 h-5 text-gray-300" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-300"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden border-t border-gray-600 bg-[#4a1515] p-4">
          <div className="flex flex-col gap-4">
            <Link
              to="/"
              className="text-gray-300 hover:text-gray-100 font-medium"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="text-gray-300 hover:text-gray-100 font-medium"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="text-gray-300 hover:text-gray-100 font-medium"
            >
              About
            </Link>
            <Link
              to="/terms"
              className="text-gray-300 hover:text-gray-100 font-medium"
            >
              Terms
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
