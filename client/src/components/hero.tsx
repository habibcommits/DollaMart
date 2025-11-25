import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Truck, Shield, Heart } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Hero background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent opacity-95" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
      
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
            <Heart className="h-4 w-4 fill-current" />
            <span className="font-heading font-medium text-sm">Pakistan's #1 Value Store</span>
          </div>

          {/* Main heading */}
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
            Everything Just{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Rs. 100!</span>
              <span className="absolute -inset-1 bg-price rounded-lg -rotate-2" />
            </span>
          </h1>
          
          <p className="text-white/90 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            Discover quality products at unbeatable prices. Kitchen, Home, Toys, Beauty & more - all for just Rs. 100 each!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-white text-primary font-heading font-semibold px-8" asChild>
              <Link href="/#products" data-testid="button-shop-now">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop Now
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 bg-white/10 text-white backdrop-blur-sm font-heading font-semibold px-8" asChild>
              <Link href="/?category=Kitchen" data-testid="button-view-categories">
                Browse Categories
              </Link>
            </Button>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <Truck className="h-6 w-6 flex-shrink-0" />
            <div className="text-left">
              <p className="font-heading font-semibold text-sm">Free Delivery</p>
              <p className="text-xs text-white/70">On orders Rs. 500+</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <Shield className="h-6 w-6 flex-shrink-0" />
            <div className="text-left">
              <p className="font-heading font-semibold text-sm">Secure Payment</p>
              <p className="text-xs text-white/70">100% Protected</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="h-6 w-6 flex-shrink-0 flex items-center justify-center font-heading font-bold text-lg">$1</div>
            <div className="text-left">
              <p className="font-heading font-semibold text-sm">Fixed Price</p>
              <p className="text-xs text-white/70">All items Rs. 100</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <Heart className="h-6 w-6 flex-shrink-0" />
            <div className="text-left">
              <p className="font-heading font-semibold text-sm">Quality Items</p>
              <p className="text-xs text-white/70">Satisfaction Guaranteed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave decoration at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L60 55C120 50 240 40 360 35C480 30 600 30 720 33.3C840 37 960 43 1080 45C1200 47 1320 45 1380 44L1440 43V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" className="fill-background"/>
        </svg>
      </div>
    </section>
  );
}
