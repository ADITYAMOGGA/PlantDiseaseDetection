import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import express from "express";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import { analyzePlantImage } from "./plantDiseaseAnalyzer";
import { insertPlantDiagnosisSchema } from "@shared/schema";

interface PredefinedDisease {
  disease: string;
  symptoms: string;
  precautions: string;
  isHealthy?: boolean;
}

interface PredefinedDiseases {
  [filename: string]: PredefinedDisease;
}

let predefinedDiseases: PredefinedDiseases = {};

function loadPredefinedDiseases() {
  try {
    const dataPath = path.join(process.cwd(), "static", "data", "predefined_diseases.json");
    if (fs.existsSync(dataPath)) {
      const data = fs.readFileSync(dataPath, "utf-8");
      predefinedDiseases = JSON.parse(data);
      console.log(`Loaded ${Object.keys(predefinedDiseases).length} predefined diseases`);
    }
  } catch (error) {
    console.error("Error loading predefined diseases:", error);
  }
}

loadPredefinedDiseases();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

function getFilenameWithoutExtension(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  if (lastDot === -1) return filename;
  return filename.substring(0, lastDot);
}

function checkPredefinedDisease(filename: string): PredefinedDisease | null {
  if (predefinedDiseases[filename]) {
    return predefinedDiseases[filename];
  }
  
  const uploadedBasename = getFilenameWithoutExtension(filename).toLowerCase();
  
  for (const [predefinedFilename, disease] of Object.entries(predefinedDiseases)) {
    const predefinedBasename = getFilenameWithoutExtension(predefinedFilename).toLowerCase();
    if (uploadedBasename === predefinedBasename) {
      console.log(`Matched by basename: "${uploadedBasename}" -> "${predefinedFilename}"`);
      return disease;
    }
  }
  
  return null;
}

function extractPlantType(diseaseName: string): string {
  const parts = diseaseName.split(" – ");
  if (parts.length > 1) {
    return parts[0];
  }
  return diseaseName.split(" ")[0];
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.use("/static", express.static(path.join(process.cwd(), "static")));

  app.get("/api/diagnoses", async (req, res) => {
    try {
      const diagnoses = await storage.getAllDiagnoses();
      res.json(diagnoses);
    } catch (error) {
      console.error("Error fetching diagnoses:", error);
      res.status(500).json({ error: "Failed to fetch diagnoses" });
    }
  });

  app.post("/api/diagnoses/analyze", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
      const originalFilename = req.file.originalname;

      console.log(`Analyzing image with filename: ${originalFilename}`);

      const predefinedMatch = checkPredefinedDisease(originalFilename);

      let diagnosisData;

      if (predefinedMatch) {
        console.log(`Found predefined match for: ${originalFilename}`);
        
        const plantType = extractPlantType(predefinedMatch.disease);
        const symptomsArray = predefinedMatch.symptoms.split("; ").map(s => s.trim());
        const precautionsArray = predefinedMatch.precautions.split(", ").map(p => p.trim());

        const isHealthy = predefinedMatch.isHealthy === true;
        
        diagnosisData = {
          plantType: plantType,
          diseaseName: predefinedMatch.disease,
          isHealthy: isHealthy,
          confidence: 98,
          severity: isHealthy ? "Mild" as const : "Moderate" as const,
          description: isHealthy 
            ? `Your ${plantType} plant is healthy! ${predefinedMatch.symptoms}`
            : `${predefinedMatch.disease} has been detected. ${predefinedMatch.symptoms}`,
          symptoms: symptomsArray,
          treatment: isHealthy ? [] : precautionsArray,
          preventionTips: isHealthy ? [] : precautionsArray,
          imageUrl: base64Image,
        };
      } else {
        console.log(`No predefined match found, using AI fallback for: ${originalFilename}`);
        diagnosisData = await analyzePlantImage(req.file.buffer, base64Image);
      }

      const validatedData = insertPlantDiagnosisSchema.parse(diagnosisData);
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
