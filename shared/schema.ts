import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const plantDiagnoses = pgTable("plant_diagnoses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantType: text("plant_type").notNull(),
  diseaseName: text("disease_name"),
  isHealthy: boolean("is_healthy").notNull(),
  confidence: integer("confidence").notNull(),
  severity: text("severity"),
  description: text("description").notNull(),
  symptoms: text("symptoms").array(),
  treatment: text("treatment").array(),
  preventionTips: text("prevention_tips").array(),
  imageUrl: text("image_url").notNull(),
  analyzedAt: timestamp("analyzed_at", { mode: "string" }).notNull().defaultNow(),
});

export const insertPlantDiagnosisSchema = createInsertSchema(plantDiagnoses).omit({
  id: true,
  analyzedAt: true,
});

export type InsertPlantDiagnosis = z.infer<typeof insertPlantDiagnosisSchema>;
export type PlantDiagnosis = typeof plantDiagnoses.$inferSelect;
