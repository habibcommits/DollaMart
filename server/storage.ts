import { 
  type Product, type InsertProduct,
  type Order, type InsertOrder,
  type User, type InsertUser 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Orders
  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByNumber(orderNumber: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  
  // Users (for admin)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

function generateOrderNumber(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "ODS-";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private users: Map<string, User>;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    this.users = new Map();
    
    // Initialize with sample products
    this.initializeSampleProducts();
  }

  private initializeSampleProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Kitchen Organizer Set",
        description: "Multi-purpose kitchen organizer with compartments for utensils, spices, and more. Perfect for keeping your kitchen tidy and organized.",
        category: "Kitchen",
        imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop",
        inStock: true,
        featured: true,
      },
      {
        name: "LED Desk Lamp",
        description: "Energy-efficient LED desk lamp with adjustable brightness. Great for reading, studying, or working from home.",
        category: "Electronics",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
        inStock: true,
        featured: true,
      },
      {
        name: "Plush Teddy Bear",
        description: "Soft and cuddly teddy bear, perfect for kids of all ages. Makes a great gift for birthdays or special occasions.",
        category: "Toys",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop",
        inStock: true,
        featured: true,
      },
      {
        name: "Makeup Brush Set",
        description: "Professional 5-piece makeup brush set for flawless application. Soft bristles suitable for all skin types.",
        category: "Beauty",
        imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=600&fit=crop",
        inStock: true,
        featured: true,
      },
      {
        name: "Wall Clock - Modern Design",
        description: "Stylish wall clock with minimalist design. Silent movement mechanism for peaceful environments.",
        category: "Home",
        imageUrl: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Notebook Set - 3 Pack",
        description: "Set of 3 premium notebooks with lined pages. Perfect for school, office, or personal journaling.",
        category: "Office",
        imageUrl: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Garden Trowel Set",
        description: "Durable garden tools set including trowel, fork, and cultivator. Ergonomic handles for comfortable grip.",
        category: "Garden",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Party Balloons - 20 Pack",
        description: "Colorful latex balloons for parties and celebrations. Includes assorted colors for any occasion.",
        category: "Party",
        imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Silicone Spatula Set",
        description: "Heat-resistant silicone spatula set for cooking and baking. Non-stick friendly and easy to clean.",
        category: "Kitchen",
        imageUrl: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "USB LED Strip Lights",
        description: "Flexible LED strip lights with USB power. Create ambient lighting for your room or workspace.",
        category: "Electronics",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Building Blocks Set",
        description: "Creative building blocks for kids. Encourages imagination and motor skill development.",
        category: "Toys",
        imageUrl: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Face Mask Sheet Pack",
        description: "Hydrating face mask sheets for glowing skin. Contains natural extracts for skin nourishment.",
        category: "Beauty",
        imageUrl: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Photo Frame - Gold Finish",
        description: "Elegant photo frame with gold finish. Display your favorite memories in style.",
        category: "Home",
        imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Sticky Notes Cube",
        description: "Colorful sticky notes cube with 400 sheets. Perfect for reminders, notes, and organization.",
        category: "Office",
        imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Plant Pots - 3 Pack",
        description: "Decorative plant pots set for indoor plants. Made from durable plastic with drainage holes.",
        category: "Garden",
        imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop",
        inStock: true,
        featured: false,
      },
      {
        name: "Party Hats - 6 Pack",
        description: "Colorful party hats for celebrations. One size fits all with elastic band.",
        category: "Party",
        imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&h=600&fit=crop",
        inStock: false,
        featured: false,
      },
    ];

    sampleProducts.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = { ...product, id };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    
    const updated: Product = { ...existing, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Orders
  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort((a, b) => {
      // Sort by most recent first (assuming order number contains timestamp info)
      return b.orderNumber.localeCompare(a.orderNumber);
    });
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    return Array.from(this.orders.values()).find(
      (order) => order.orderNumber === orderNumber
    );
  }

  async createOrder(orderData: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const orderNumber = generateOrderNumber();
    const order: Order = {
      ...orderData,
      id,
      orderNumber,
      status: orderData.status || "pending",
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const existing = this.orders.get(id);
    if (!existing) return undefined;
    
    const updated: Order = { ...existing, status };
    this.orders.set(id, updated);
    return updated;
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
}

export const storage = new MemStorage();
