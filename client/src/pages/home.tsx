import { useQuery } from "@tanstack/react-query";
import { useSearch } from "wouter";
import { Hero } from "@/components/hero";
import { ProductGrid } from "@/components/product-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { categories, type Product } from "@shared/schema";
import { Sparkles, TrendingUp, Package } from "lucide-react";

export default function Home() {
  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  const selectedCategory = searchParams.get("category");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const featuredProducts = products.filter((p) => p.featured && p.inStock);
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Featured Products Section */}
      {!selectedCategory && featuredProducts.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-warning" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl md:text-3xl">Featured Products</h2>
              <p className="text-muted-foreground text-sm">Our best picks for you</p>
            </div>
          </div>
          <ProductGrid products={featuredProducts.slice(0, 4)} isLoading={isLoading} />
        </section>
      )}

      {/* Category filter pills - visible when on homepage */}
      {!selectedCategory && (
        <section className="container mx-auto px-4 pb-8">
          <Separator className="mb-8" />
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl md:text-3xl">Shop by Category</h2>
              <p className="text-muted-foreground text-sm">Browse our wide selection</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const count = products.filter((p) => p.category === category).length;
              return (
                <a 
                  key={category} 
                  href={`/?category=${category}`}
                  data-testid={`button-category-${category.toLowerCase()}`}
                >
                  <Button variant="outline" className="gap-2">
                    {category}
                    <Badge variant="secondary" className="text-xs">
                      {count}
                    </Badge>
                  </Button>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* All Products Section */}
      <section className="container mx-auto px-4 py-8" id="products">
        {selectedCategory && (
          <div className="mb-6">
            <a href="/">
              <Button variant="outline" size="sm" className="mb-4" data-testid="button-back-all">
                Back to All Products
              </Button>
            </a>
          </div>
        )}
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-2xl md:text-3xl">
              {selectedCategory ? selectedCategory : "All Products"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {selectedCategory 
                ? `Browse our ${selectedCategory.toLowerCase()} collection` 
                : "Everything just Rs. 100!"}
            </p>
          </div>
        </div>
        
        <ProductGrid 
          products={filteredProducts} 
          isLoading={isLoading}
          emptyMessage={selectedCategory ? `No ${selectedCategory.toLowerCase()} products found` : "No products available"}
        />
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-card border-t border-b py-12 mt-8">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-center mb-8">
            Why Choose One Dollar Store?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="font-heading font-bold text-2xl text-primary">Rs.100</span>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Fixed Prices</h3>
              <p className="text-muted-foreground text-sm">
                Every single item in our store costs just Rs. 100. No hidden charges, no surprises!
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/10 flex items-center justify-center">
                <Package className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Quality Products</h3>
              <p className="text-muted-foreground text-sm">
                We carefully select each product to ensure quality meets our high standards.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-warning/10 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-warning" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Wide Selection</h3>
              <p className="text-muted-foreground text-sm">
                From kitchen to toys, beauty to electronics - find everything you need here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
