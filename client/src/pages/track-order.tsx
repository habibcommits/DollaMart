import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Search, Package, CheckCircle, Clock, Truck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Order, OrderItem } from "@shared/schema";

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

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: order, isLoading, error } = useQuery<Order>({
    queryKey: ["/api/orders", searchQuery],
    enabled: !!searchQuery,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(orderNumber.trim());
  };

  const orderItems: OrderItem[] = order ? JSON.parse(order.items) : [];
  const currentStatusIndex = order ? statusSteps.findIndex((s) => s.status === order.status) : -1;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <Button variant="ghost" className="mb-6 gap-2" asChild>
          <Link href="/" data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
            <Package className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-heading font-bold text-3xl mb-2">Track Your Order</h1>
          <p className="text-muted-foreground">Enter your order number to see the status</p>
        </div>

        {/* Search form */}
        <Card className="mb-8">
          <CardContent className="py-6">
            <form onSubmit={handleSearch} className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter order number (e.g., ODS-ABC123)"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="pl-10"
                  data-testid="input-order-number"
                />
              </div>
              <Button type="submit" disabled={!orderNumber.trim()} data-testid="button-search">
                Track
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Loading state */}
        {isLoading && (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-muted-foreground">Searching for order...</p>
            </CardContent>
          </Card>
        )}

        {/* Not found state */}
        {searchQuery && !isLoading && !order && (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center">
                <Package className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Order Not Found</h3>
              <p className="text-muted-foreground">
                We couldn't find an order with number "{searchQuery}". Please check the number and try again.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Order found */}
        {order && (
          <div className="space-y-6">
            {/* Order header */}
            <Card>
              <CardContent className="py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Order Number</p>
                    <p className="font-heading font-bold text-xl" data-testid="text-order-number">
                      {order.orderNumber}
                    </p>
                  </div>
                  <Badge className={statusColors[order.status]} data-testid="badge-status">
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Status tracker */}
            {order.status !== "cancelled" && (
              <Card>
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

            {/* Order items */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Items</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {orderItems.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2">
                    <div>
                      <p className="font-medium">{item.productName}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity} × Rs. {item.price}</p>
                    </div>
                    <p className="font-medium">Rs. {item.quantity * item.price}</p>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-heading font-semibold">
                  <span>Total</span>
                  <span className="text-price">Rs. {order.totalAmount}</span>
                </div>
              </CardContent>
            </Card>

            {/* Delivery info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Delivery Address</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{order.customerName}</p>
                <p className="text-muted-foreground">{order.address}</p>
                <p className="text-muted-foreground">{order.city}</p>
                <p className="text-muted-foreground">{order.customerPhone}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
