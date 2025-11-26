import { type User, type InsertUser, type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const initialProducts: Product[] = [
      {
        id: "1",
        name: "Selada Hijau Segar",
        category: "Sayuran",
        price: 15000,
        unit: "500 gram",
        description: "Selada hijau segar dari petani lokal, sempurna untuk salad",
        image: "product_photo_lettuce.png",
        stock: 100,
      },
      {
        id: "2",
        name: "Tomat Merah",
        category: "Sayuran",
        price: 12000,
        unit: "1 kg",
        description: "Tomat merah segar dan matang sempurna untuk masakan",
        image: "product_photo_tomatoes.png",
        stock: 100,
      },
      {
        id: "3",
        name: "Wortel Segar",
        category: "Sayuran",
        price: 10000,
        unit: "1 kg",
        description: "Wortel organik kaya vitamin A",
        image: "product_photo_carrots.png",
        stock: 100,
      },
      {
        id: "4",
        name: "Brokoli",
        category: "Sayuran",
        price: 18000,
        unit: "500 gram",
        description: "Brokoli segar kaya nutrisi dan antioksidan",
        image: "product_photo_broccoli.png",
        stock: 100,
      },
      {
        id: "5",
        name: "Apel Fuji",
        category: "Buah-buahan",
        price: 35000,
        unit: "1 kg",
        description: "Apel Fuji manis dan renyah langsung dari kebun",
        image: "product_photo_apples.png",
        stock: 100,
      },
      {
        id: "6",
        name: "Jeruk Manis",
        category: "Buah-buahan",
        price: 25000,
        unit: "1 kg",
        description: "Jeruk manis kaya vitamin C",
        image: "product_photo_oranges.png",
        stock: 100,
      },
      {
        id: "7",
        name: "Bayam Hijau",
        category: "Sayuran",
        price: 8000,
        unit: "500 gram",
        description: "Bayam segar organik untuk sayur dan smoothie",
        image: "product_photo_spinach.png",
        stock: 100,
      },
      {
        id: "8",
        name: "Timun Segar",
        category: "Sayuran",
        price: 9000,
        unit: "1 kg",
        description: "Timun segar untuk salad dan acar",
        image: "product_photo_cucumbers.png",
        stock: 100,
      },
      {
        id: "9",
        name: "Strawberry",
        category: "Buah-buahan",
        price: 45000,
        unit: "500 gram",
        description: "Strawberry segar dan manis",
        image: "product_photo_strawberries.png",
        stock: 100,
      },
    ];

    initialProducts.forEach((product) => {
      this.products.set(product.id, product);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter((product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery)
    );
  }
}

export const storage = new MemStorage();
