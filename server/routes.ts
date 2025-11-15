import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { analyzePlantImage } from "./plantDiseaseAnalyzer";
import { insertPlantDiagnosisSchema } from "@shared/schema";

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all diagnoses
  app.get("/api/diagnoses", async (req, res) => {
    try {
      const diagnoses = await storage.getAllDiagnoses();
      res.json(diagnoses);
    } catch (error) {
      console.error("Error fetching diagnoses:", error);
      res.status(500).json({ error: "Failed to fetch diagnoses" });
    }
  });

  // Analyze plant image and create diagnosis
  app.post("/api/diagnoses/analyze", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // Convert buffer to base64 for storage
      const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

      // Analyze the image using our sophisticated mock AI
      const diagnosisData = await analyzePlantImage(
        req.file.buffer,
        base64Image
      );

      // Validate the diagnosis data against the schema before storing
      const validatedData = insertPlantDiagnosisSchema.parse(diagnosisData);

      // Store the diagnosis
      const diagnosis = await storage.createDiagnosis(validatedData);

      res.json(diagnosis);
    } catch (error) {
      console.error("Error analyzing image:", error);
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid diagnosis data format" });
      }
      res.status(500).json({ error: "Failed to analyze image" });
    }
  });

  // Get a specific diagnosis by ID
  app.get("/api/diagnoses/:id", async (req, res) => {
    try {
      const diagnosis = await storage.getDiagnosis(req.params.id);
      if (!diagnosis) {
        return res.status(404).json({ error: "Diagnosis not found" });
      }
      res.json(diagnosis);
    } catch (error) {
      console.error("Error fetching diagnosis:", error);
      res.status(500).json({ error: "Failed to fetch diagnosis" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
