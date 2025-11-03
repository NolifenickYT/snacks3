import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-gray-600 cursor-pointer h-full bg-gray-900">
        <div className="relative overflow-hidden bg-gray-800 h-48">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">
            {product.category}
          </p>
          <h3 className="font-bold text-lg text-gray-300 mb-2 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-gray-600">
            <span className="text-2xl font-bold text-gray-300">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
