import { type User, type InsertUser, type PlantDiagnosis, type InsertPlantDiagnosis } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getDiagnosis(id: string): Promise<PlantDiagnosis | undefined>;
  getAllDiagnoses(): Promise<PlantDiagnosis[]>;
  createDiagnosis(diagnosis: InsertPlantDiagnosis): Promise<PlantDiagnosis>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private diagnoses: Map<string, PlantDiagnosis>;

  constructor() {
    this.users = new Map();
    this.diagnoses = new Map();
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

  async getDiagnosis(id: string): Promise<PlantDiagnosis | undefined> {
    return this.diagnoses.get(id);
  }

  async getAllDiagnoses(): Promise<PlantDiagnosis[]> {
    return Array.from(this.diagnoses.values()).sort(
      (a, b) => new Date(b.analyzedAt).getTime() - new Date(a.analyzedAt).getTime()
    );
  }

  async createDiagnosis(insertDiagnosis: InsertPlantDiagnosis): Promise<PlantDiagnosis> {
    const id = randomUUID();
    const now = new Date();
    const diagnosis: PlantDiagnosis = {
      ...insertDiagnosis,
      id,
      analyzedAt: now,
    };
    this.diagnoses.set(id, diagnosis);
    return diagnosis;
  }
}

export const storage = new MemStorage();
