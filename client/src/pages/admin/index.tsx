import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  DollarSign,
  Box,
  ClipboardList
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdminLayout } from "@/components/admin-layout";
import type { Product, Order } from "@shared/schema";

export default function AdminDashboard() {
  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: orders = [] } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  const totalProducts = products.length;
  const inStockProducts = products.filter((p) => p.inStock).length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const recentOrders = orders.slice(0, 5);

  return (
    <AdminLayout>
      <h2 className="font-heading font-bold text-2xl mb-6">Dashboard Overview</h2>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="font-heading font-bold text-3xl" data-testid="stat-total-products">{totalProducts}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {inStockProducts} in stock
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Package className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="font-heading font-bold text-3xl" data-testid="stat-total-orders">{totalOrders}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {pendingOrders} pending
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-warning/20 flex items-center justify-center flex-shrink-0">
                <ShoppingCart className="h-6 w-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="font-heading font-bold text-3xl" data-testid="stat-revenue">Rs. {totalRevenue}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  From {totalOrders} orders
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                <DollarSign className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Order</p>
                <p className="font-heading font-bold text-3xl" data-testid="stat-avg-order">
                  Rs. {totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Per order
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Link href="/admin/products">
          <Card className="hover-elevate cursor-pointer">
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Box className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold">Manage Products</h3>
                <p className="text-sm text-muted-foreground">Add, edit, or remove products</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/orders">
          <Card className="hover-elevate cursor-pointer">
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-warning/20 flex items-center justify-center flex-shrink-0">
                <ClipboardList className="h-6 w-6 text-warning" />
              </div>
              <div>
                <h3 className="font-heading font-semibold">Manage Orders</h3>
                <p className="text-sm text-muted-foreground">View and update order status</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap">
          <CardTitle>Recent Orders</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/orders" data-testid="button-view-all-orders">
              View All
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No orders yet</p>
          ) : (
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between gap-4 p-3 bg-muted/50 rounded-lg flex-wrap"
                  data-testid={`recent-order-${order.id}`}
                >
                  <div>
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-sm text-muted-foreground">{order.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">Rs. {order.totalAmount}</p>
                    <Badge
                      variant="outline"
                      className={
                        order.status === "delivered"
                          ? "border-success text-success"
                          : order.status === "pending"
                          ? "border-warning text-warning"
                          : ""
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
