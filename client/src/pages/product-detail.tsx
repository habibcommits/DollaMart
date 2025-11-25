import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, ShoppingCart, Check, Truck, Shield, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/lib/cart-context";
import { ProductGrid } from "@/components/product-grid";
import type { Product } from "@shared/schema";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
  });

  const { data: allProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const relatedProducts = allProducts
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="aspect-square rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-16 w-48" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="font-heading font-bold text-2xl mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
        <Button asChild data-testid="button-back-home">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <Button variant="ghost" className="mb-6 gap-2" asChild>
        <Link href="/" data-testid="button-back">
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="relative">
          <div className="aspect-square rounded-lg overflow-hidden bg-muted">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
              data-testid="img-product"
            />
          </div>
          
          {/* Price badge */}
          <div className="absolute top-4 right-4">
            <div className="bg-price text-price-foreground font-heading font-bold text-2xl px-5 py-2 rounded-full shadow-lg">
              Rs. 100
            </div>
          </div>

          {/* Featured badge */}
          {product.featured && (
            <Badge className="absolute top-4 left-4 bg-warning text-warning-foreground font-heading">
              Featured
            </Badge>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Category */}
          <Badge variant="outline" data-testid="badge-category">{product.category}</Badge>

          {/* Title */}
          <h1 className="font-heading font-bold text-3xl md:text-4xl" data-testid="text-product-name">
            {product.name}
          </h1>

          {/* Description */}
          <p className="text-muted-foreground text-lg" data-testid="text-description">
            {product.description}
          </p>

          {/* Price display */}
          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-heading font-bold text-4xl text-price" data-testid="text-price">Rs. 100</span>
              <span className="text-muted-foreground">per item</span>
            </div>
            <p className="text-success flex items-center gap-2">
              <Check className="h-4 w-4" />
              {product.inStock ? "In Stock" : "Out of Stock"}
            </p>
          </div>

          {/* Quantity selector */}
          <div className="flex items-center gap-4">
            <span className="font-medium">Quantity:</span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                data-testid="button-decrease-quantity"
              >
                -
              </Button>
              <span className="w-12 text-center font-medium" data-testid="text-quantity">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity((q) => q + 1)}
                data-testid="button-increase-quantity"
              >
                +
              </Button>
            </div>
            <span className="text-muted-foreground">
              Total: <span className="font-heading font-bold text-foreground">Rs. {quantity * 100}</span>
            </span>
          </div>

          {/* Add to cart button */}
          <Button
            size="lg"
            className="w-full font-heading gap-2"
            onClick={handleAddToCart}
            disabled={!product.inStock || isAdded}
            data-testid="button-add-to-cart"
          >
            {isAdded ? (
              <>
                <Check className="h-5 w-5" />
                Added to Cart!
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </>
            )}
          </Button>

          <Separator />

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <Truck className="h-6 w-6 mx-auto mb-2 text-success" />
              <p className="text-xs font-medium">Free Delivery</p>
              <p className="text-xs text-muted-foreground">On Rs. 500+</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-xs font-medium">Secure Payment</p>
              <p className="text-xs text-muted-foreground">100% Safe</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <Package className="h-6 w-6 mx-auto mb-2 text-warning" />
              <p className="text-xs font-medium">Quality</p>
              <p className="text-xs text-muted-foreground">Guaranteed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12 pt-8 border-t">
          <ProductGrid
            products={relatedProducts}
            title={`More from ${product.category}`}
          />
        </section>
      )}
    </div>
  );
}
