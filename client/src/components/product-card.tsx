import { Link } from "wouter";
import { ShoppingCart, Eye, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@shared/schema";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <Link href={`/product/${product.id}`} data-testid={`card-product-${product.id}`}>
      <Card className="group h-full overflow-visible hover-elevate transition-all duration-300">
        <CardContent className="p-0">
            {/* Image container */}
            <div className="relative aspect-square overflow-hidden rounded-t-lg bg-muted">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Price badge - top right */}
              <div className="absolute top-3 right-3 z-10">
                <div className="bg-price text-price-foreground font-heading font-bold text-lg px-3 py-1.5 rounded-full shadow-lg price-badge" data-testid={`badge-price-${product.id}`}>
                  Rs. 100
                </div>
              </div>

              {/* Stock badge */}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <Badge variant="secondary" className="text-sm font-heading">
                    Out of Stock
                  </Badge>
                </div>
              )}

              {/* Featured badge */}
              {product.featured && product.inStock && (
                <Badge className="absolute top-3 left-3 bg-warning text-warning-foreground font-heading">
                  Featured
                </Badge>
              )}

              {/* Quick view overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="gap-2 shadow-lg"
                    data-testid={`button-view-${product.id}`}
                  >
                    <Eye className="h-4 w-4" />
                    Quick View
                  </Button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              {/* Category */}
              <Badge variant="outline" className="text-xs font-normal" data-testid={`badge-category-${product.id}`}>
                {product.category}
              </Badge>

              {/* Product name */}
              <h3 className="font-heading font-semibold text-base line-clamp-2 min-h-[2.5rem]" data-testid={`text-name-${product.id}`}>
                {product.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]" data-testid={`text-description-${product.id}`}>
                {product.description}
              </p>

              {/* Add to cart button */}
              <Button
                className="w-full gap-2 font-heading"
                onClick={handleAddToCart}
                disabled={!product.inStock || isAdded}
                data-testid={`button-add-to-cart-${product.id}`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
    </Link>
  );
}
