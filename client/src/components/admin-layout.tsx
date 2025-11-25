import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard,
  Box,
  ClipboardList,
  ArrowLeft,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useQuery } from "@tanstack/react-query";
import type { Order } from "@shared/schema";
import type { ReactNode } from "react";

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();

  const { data: orders = [] } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  const pendingOrders = orders.filter((o) => o.status === "pending").length;

  const menuItems = [
    {
      title: "Dashboard",
      url: "/admin",
      icon: LayoutDashboard,
      isActive: location === "/admin",
    },
    {
      title: "Products",
      url: "/admin/products",
      icon: Box,
      isActive: location === "/admin/products",
    },
    {
      title: "Orders",
      url: "/admin/orders",
      icon: ClipboardList,
      isActive: location === "/admin/orders",
      badge: pendingOrders > 0 ? pendingOrders : undefined,
    },
  ];

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex min-h-screen w-full">
        <Sidebar>
          <SidebarHeader className="border-b border-sidebar-border p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-heading font-bold text-sm">$1</span>
              </div>
              <div className="min-w-0">
                <h2 className="font-heading font-bold text-sm truncate">Admin Panel</h2>
                <p className="text-xs text-sidebar-foreground/70 truncate">One Dollar Store</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={item.isActive}
                      >
                        <Link 
                          href={item.url} 
                          className="flex items-center gap-3 w-full"
                          data-testid={`link-${item.title.toLowerCase()}`}
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                          {item.badge && (
                            <Badge className="ml-auto bg-price text-price-foreground text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-sidebar-border p-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors" 
              data-testid="button-back-store"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Store
            </Link>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-col flex-1 min-w-0">
          {/* Header */}
          <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b bg-background px-4 py-3">
            <div className="flex items-center gap-2">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <span className="font-heading font-semibold text-lg hidden sm:block">Admin Panel</span>
            </div>
            <ThemeToggle />
          </header>

          {/* Main content */}
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
