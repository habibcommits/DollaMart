import { Link } from "wouter";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/lib/cart-context";

export function CartDrawer() {
  const { items, removeItem, updateQuantity, totalItems, totalAmount, isCartOpen, setIsCartOpen } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg p-0 flex flex-col">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="font-heading flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Shopping Cart ({totalItems} items)
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Looks like you haven't added any items yet
            </p>
            <Button onClick={() => setIsCartOpen(false)} data-testid="button-continue-shopping">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3 p-3 bg-card rounded-lg border"
                    data-testid={`cart-item-${item.product.id}`}
                  >
                    {/* Product image */}
                    <div className="w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-heading font-medium text-sm line-clamp-2 mb-1" data-testid={`cart-item-name-${item.product.id}`}>
                        {item.product.name}
                      </h4>
                      <p className="text-price font-heading font-bold text-sm" data-testid={`cart-item-price-${item.product.id}`}>
                        Rs. 100
                      </p>

                      {/* Quantity controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            data-testid={`button-decrease-${item.product.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium text-sm" data-testid={`text-quantity-${item.product.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            data-testid={`button-increase-${item.product.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.product.id)}
                          data-testid={`button-remove-${item.product.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Cart footer */}
            <div className="border-t p-4 bg-card space-y-4">
              {/* Subtotal */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                  <span className="font-medium" data-testid="text-subtotal">Rs. {totalAmount * 100}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-medium text-success" data-testid="text-delivery">
                    {totalAmount >= 5 ? "Free" : "Rs. 50"}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-heading font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-price" data-testid="text-total">
                    Rs. {totalAmount * 100 + (totalAmount >= 5 ? 0 : 50)}
                  </span>
                </div>
              </div>

              {/* Free delivery message */}
              {totalAmount < 5 && (
                <div className="bg-success/10 text-success text-sm p-3 rounded-md text-center">
                  Add Rs. {(5 - totalAmount) * 100} more for free delivery!
                </div>
              )}

              {/* Checkout button */}
              <Button 
                className="w-full font-heading" 
                size="lg"
                onClick={() => setIsCartOpen(false)}
                asChild
              >
                <Link href="/checkout" data-testid="button-checkout">
                  Proceed to Checkout
                </Link>
              </Button>

              {/* Continue shopping */}
              <Button
                variant="outline"
                className="w-full font-heading"
                onClick={() => setIsCartOpen(false)}
                data-testid="button-continue-shopping-footer"
              >
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
