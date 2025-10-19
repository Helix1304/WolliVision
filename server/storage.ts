import {
  users,
  brands,
  generatedContent,
  type User,
  type UpsertUser,
  type Brand,
  type InsertBrand,
  type GeneratedContent,
  type InsertGeneratedContent,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User operations (IMPORTANT: mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Brand operations
  getUserBrands(userId: string): Promise<Brand[]>;
  createBrand(brand: InsertBrand): Promise<Brand>;
  
  // Generated content operations
  getUserContent(userId: string): Promise<GeneratedContent[]>;
  createContent(content: InsertGeneratedContent): Promise<GeneratedContent>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getUserBrands(userId: string): Promise<Brand[]> {
    return await db.select().from(brands).where(eq(brands.userId, userId));
  }

  async createBrand(brand: InsertBrand): Promise<Brand> {
    const [newBrand] = await db
      .insert(brands)
      .values(brand)
      .returning();
    return newBrand;
  }

  async getUserContent(userId: string): Promise<GeneratedContent[]> {
    return await db.select().from(generatedContent).where(eq(generatedContent.userId, userId));
  }

  async createContent(content: InsertGeneratedContent): Promise<GeneratedContent> {
    const [newContent] = await db
      .insert(generatedContent)
      .values(content)
      .returning();
    return newContent;
  }
}

export const storage = new DatabaseStorage();
