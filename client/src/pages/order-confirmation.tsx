import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { CheckCircle, Package, Truck, Clock, Phone, ArrowLeft, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Order, OrderItem } from "@shared/schema";
import { useState } from "react";

const statusSteps = [
  { status: "pending", label: "Order Placed", icon: Package },
  { status: "confirmed", label: "Confirmed", icon: CheckCircle },
  { status: "processing", label: "Processing", icon: Clock },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "delivered", label: "Delivered", icon: CheckCircle },
];

const statusColors: Record<string, string> = {
  pending: "bg-warning text-warning-foreground",
  confirmed: "bg-primary text-primary-foreground",
  processing: "bg-primary text-primary-foreground",
  shipped: "bg-primary text-primary-foreground",
  delivered: "bg-success text-success-foreground",
  cancelled: "bg-destructive text-destructive-foreground",
};

export default function OrderConfirmation() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const [copied, setCopied] = useState(false);

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ["/api/orders", orderNumber],
  });

  const copyOrderNumber = () => {
    if (order) {
      navigator.clipboard.writeText(order.orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="font-heading font-bold text-2xl mb-4">Order Not Found</h1>
        <p className="text-muted-foreground mb-6">We couldn't find an order with that number.</p>
        <Button asChild data-testid="button-back-home">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  const orderItems: OrderItem[] = JSON.parse(order.items);
  const currentStatusIndex = statusSteps.findIndex((s) => s.status === order.status);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Success header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>
          <h1 className="font-heading font-bold text-3xl mb-2" data-testid="text-order-success">
            Order Placed Successfully!
          </h1>
          <p className="text-muted-foreground">
            Thank you for shopping with One Dollar Store
          </p>
        </div>

        {/* Order number */}
        <Card className="mb-6">
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Order Number</p>
                <p className="font-heading font-bold text-xl" data-testid="text-order-number">
                  {order.orderNumber}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={copyOrderNumber}
                className="gap-2"
                data-testid="button-copy-order"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Order status tracker */}
        {order.status !== "cancelled" && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="flex justify-between">
                  {statusSteps.map((step, index) => {
                    const isActive = index <= currentStatusIndex;
                    const Icon = step.icon;
                    return (
                      <div key={step.status} className="flex flex-col items-center relative z-10">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            isActive ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className={`text-xs mt-2 text-center ${isActive ? "font-medium" : "text-muted-foreground"}`}>
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
                {/* Progress line */}
                <div className="absolute top-5 left-5 right-5 h-0.5 bg-muted -z-0">
                  <div
                    className="h-full bg-success transition-all duration-500"
                    style={{ width: `${(currentStatusIndex / (statusSteps.length - 1)) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Cancelled status */}
        {order.status === "cancelled" && (
          <Card className="mb-6 border-destructive">
            <CardContent className="py-6 text-center">
              <Badge className="bg-destructive text-destructive-foreground mb-2">Cancelled</Badge>
              <p className="text-muted-foreground">This order has been cancelled</p>
            </CardContent>
          </Card>
        )}

        {/* Order details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Items */}
            <div className="space-y-3">
              {orderItems.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2" data-testid={`order-item-${index}`}>
                  <div>
                    <p className="font-medium">{item.productName}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">Rs. {item.quantity * item.price}</p>
                </div>
              ))}
            </div>

            <Separator />

            {/* Totals */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>Rs. {order.totalAmount - (order.totalAmount >= 500 ? 0 : 50)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className="text-success">
                  {order.totalAmount >= 500 ? "Free" : "Rs. 50"}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between font-heading font-semibold text-lg">
                <span>Total</span>
                <span className="text-price" data-testid="text-total">Rs. {order.totalAmount}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Delivery Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium" data-testid="text-customer-name">{order.customerName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{order.customerPhone}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{order.customerEmail}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Delivery Address</p>
              <p className="font-medium">{order.address}, {order.city}</p>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="outline" className="w-full gap-2 flex-1" asChild>
            <Link href="/" data-testid="button-continue-shopping">
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </Button>
          <Button className="w-full gap-2 bg-success hover:bg-success/90 flex-1" asChild>
            <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" data-testid="button-whatsapp">
              <Phone className="h-4 w-4" />
              Contact on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
