import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center py-20">
          <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
          <p className="text-2xl text-gray-400 mb-2">Oops! Page not found</p>
          <p className="text-gray-500 mb-8">
            The page you're looking for doesn't exist.
          </p>
          <Link to="/">
            <Button className="bg-gray-400 hover:bg-gray-300 text-black font-semibold">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
