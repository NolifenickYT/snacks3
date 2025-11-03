import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#5c1a1a] text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-400 rounded flex items-center justify-center text-black text-xs font-bold">
                AS
              </div>
              Adryin's Snacks
            </h3>
            <p className="text-gray-400 text-sm">
              Your school's favorite snack destination. Premium snacks and
              drinks for students.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-300">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/" className="hover:text-gray-300 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/shop" className="hover:text-gray-300 transition">
                  Shop All
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-gray-300 transition">
                  About
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-gray-300 transition">
                  Terms
                </a>
              </li>
              <li>
                <a href="/staff" className="hover:text-gray-300 transition">
                  Staff Dashboard
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-300">Contact Us</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-gray-300 transition"
                >
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a
                  href="mailto:info@adrynsnacks.com"
                  className="hover:text-gray-300 transition"
                >
                  info@adrynsnacks.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  School Cafeteria
                  <br />
                  Your City, State 12345
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#7a2424] pt-8">
          <p className="text-center text-sm text-gray-500">
            © {currentYear} Adryin's Snacks. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
