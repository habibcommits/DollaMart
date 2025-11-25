import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, MessageCircle } from "lucide-react";
import { categories } from "@shared/schema";

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-auto">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-lg">$1</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">One Dollar Store</h3>
                <p className="text-xs text-background/70">Everything Just Rs. 100!</p>
              </div>
            </div>
            <p className="text-sm text-background/80">
              Pakistan's favorite value store offering quality products at unbeatable prices. Everything in our store is just Rs. 100!
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="https://wa.me/923001234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-success transition-colors"
                data-testid="link-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg">Categories</h4>
            <ul className="space-y-2">
              {categories.slice(0, 6).map((category) => (
                <li key={category}>
                  <Link 
                    href={`/?category=${category}`}
                    className="text-sm text-background/80 hover:text-primary transition-colors" 
                    data-testid={`footer-link-${category.toLowerCase()}`}
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/"
                  className="text-sm text-background/80 hover:text-primary transition-colors" 
                  data-testid="footer-link-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/#products"
                  className="text-sm text-background/80 hover:text-primary transition-colors" 
                  data-testid="footer-link-products"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link 
                  href="/checkout"
                  className="text-sm text-background/80 hover:text-primary transition-colors" 
                  data-testid="footer-link-checkout"
                >
                  Checkout
                </Link>
              </li>
              <li>
                <Link 
                  href="/track-order"
                  className="text-sm text-background/80 hover:text-primary transition-colors" 
                  data-testid="footer-link-track"
                >
                  Track Order
                </Link>
              </li>
              <li>
                <Link 
                  href="/admin"
                  className="text-sm text-background/80 hover:text-primary transition-colors" 
                  data-testid="footer-link-admin"
                >
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-background/80">
                  Blue Area, Jinnah Avenue,<br />
                  Islamabad, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+923001234567" className="text-sm text-background/80 hover:text-primary transition-colors">
                  +92 300 1234567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:info@onedollarstore.pk" className="text-sm text-background/80 hover:text-primary transition-colors">
                  info@onedollarstore.pk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-background/80">
                  Mon - Sat: 10:00 AM - 10:00 PM<br />
                  Sunday: 2:00 PM - 10:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-background/60">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-background/10 flex items-center justify-center">
                <span className="font-heading font-bold text-xs">SSL</span>
              </div>
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-success/20 flex items-center justify-center text-success">
                <MessageCircle className="h-4 w-4" />
              </div>
              <span>WhatsApp Support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">
                <span className="font-heading font-bold text-xs">COD</span>
              </div>
              <span>Cash on Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-background/60">
            © {new Date().getFullYear()} One Dollar Store Islamabad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
