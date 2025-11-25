import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, X, Search, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";
import { categories } from "@shared/schema";

export function Header() {
  const [location] = useLocation();
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isAdmin = location.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      {/* Top bar with contact info */}
      <div className="bg-primary text-primary-foreground py-1.5">
        <div className="container mx-auto px-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" />
              <span>+92 300 1234567</span>
            </span>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              <span>Islamabad, Pakistan</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading font-semibold">Free Delivery on Rs. 500+</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" data-testid="link-home">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-lg">$1</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading font-bold text-lg leading-tight text-foreground">One Dollar Store</h1>
              <p className="text-xs text-muted-foreground">Everything Just Rs. 100!</p>
            </div>
          </Link>

          {/* Search bar - desktop */}
          <div className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4"
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsCartOpen(true)}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-price text-price-foreground text-xs"
                  data-testid="badge-cart-count"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>

            <Button variant="outline" size="sm" className="hidden sm:flex" asChild>
              <Link href="/admin" data-testid="link-admin">
                Admin
              </Link>
            </Button>

            {/* Mobile menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-0">
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b flex items-center justify-between">
                    <span className="font-heading font-semibold">Menu</span>
                  </div>
                  
                  {/* Mobile search */}
                  <div className="p-4 border-b">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                        data-testid="input-search-mobile"
                      />
                    </div>
                  </div>

                  <nav className="flex-1 p-4">
                    <ul className="space-y-2">
                      <li>
                        <Link 
                          href="/"
                          className="block py-2 px-3 rounded-md hover-elevate font-medium"
                          onClick={() => setMobileMenuOpen(false)}
                          data-testid="link-home-mobile"
                        >
                          Home
                        </Link>
                      </li>
                      {categories.map((category) => (
                        <li key={category}>
                          <Link 
                            href={`/?category=${category}`}
                            className="block py-2 px-3 rounded-md hover-elevate"
                            onClick={() => setMobileMenuOpen(false)}
                            data-testid={`link-category-${category.toLowerCase()}-mobile`}
                          >
                            {category}
                          </Link>
                        </li>
                      ))}
                      <li className="pt-4 border-t">
                        <Link 
                          href="/admin"
                          className="block py-2 px-3 rounded-md hover-elevate font-medium"
                          onClick={() => setMobileMenuOpen(false)}
                          data-testid="link-admin-mobile"
                        >
                          Admin Panel
                        </Link>
                      </li>
                    </ul>
                  </nav>

                  <div className="p-4 border-t bg-muted">
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        +92 300 1234567
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Islamabad, Pakistan
                      </p>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Category navigation - desktop */}
      <nav className="hidden md:block border-t bg-card">
        <div className="container mx-auto px-4">
          <ul className="flex items-center gap-1 overflow-x-auto py-2">
            <li>
              <Link 
                href="/"
                className={`px-4 py-2 rounded-md font-medium text-sm transition-colors hover-elevate ${
                  location === "/" ? "bg-primary text-primary-foreground" : ""
                }`}
                data-testid="link-all-products"
              >
                All Products
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category}>
                <Link 
                  href={`/?category=${category}`}
                  className={`px-4 py-2 rounded-md font-medium text-sm transition-colors hover-elevate ${
                    location === `/?category=${category}` ? "bg-primary text-primary-foreground" : ""
                  }`}
                  data-testid={`link-category-${category.toLowerCase()}`}
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
