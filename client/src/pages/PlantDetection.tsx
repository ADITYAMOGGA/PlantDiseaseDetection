import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  Upload,
  Camera,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Shield,
  Heart,
  X,
  Info,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { PlantDiagnosis } from "@shared/schema";

export default function PlantDetection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentDiagnosis, setCurrentDiagnosis] = useState<PlantDiagnosis | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: diagnoses = [], isLoading: loadingHistory } = useQuery<PlantDiagnosis[]>({
    queryKey: ["/api/diagnoses"],
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setCurrentDiagnosis(null);
    } else if (file) {
      setError("Please select a valid image file");
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setCurrentDiagnosis(null);
    } else if (file) {
      setError("Please drop a valid image file");
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const analyzeImage = async () => {
    if (!selectedFile || !imagePreview) return;

    setAnalyzing(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await apiRequest(
        "POST",
        "/api/diagnoses/analyze",
        formData
      );

      const diagnosis: PlantDiagnosis = await response.json();

      setCurrentDiagnosis(diagnosis);
      await queryClient.invalidateQueries({ queryKey: ["/api/diagnoses"] });
    } catch (error) {
      console.error("Analysis failed:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to analyze image. Please try again."
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedFile(null);
    setImagePreview(null);
    setCurrentDiagnosis(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const goBack = () => {
    if (currentDiagnosis) {
      setCurrentDiagnosis(null);
    } else if (selectedFile) {
      resetAnalysis();
    }
  };

  const getSeverityColor = (severity?: string | null) => {
    if (!severity) return "text-muted-foreground";
    switch (severity.toLowerCase()) {
      case "mild":
        return "text-chart-4";
      case "moderate":
        return "text-chart-5";
      case "severe":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const getSeverityBadgeVariant = (severity?: string | null) => {
    if (!severity) return "secondary";
    switch (severity.toLowerCase()) {
      case "mild":
        return "secondary";
      case "moderate":
        return "default";
      case "severe":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const showBackButton = selectedFile || currentDiagnosis;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-chart-2/5">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {showBackButton && (
              <Button
                variant="ghost"
                size="icon"
                onClick={goBack}
                data-testid="button-back"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-foreground">
              PlantDoctor
            </h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowModal(true)}
            data-testid="button-capstone-info"
          >
            <Info className="mr-2 h-4 w-4" />
            Capstone Project
          </Button>
        </div>
      </header>

      <main className="container py-8 md:py-12">
        {/* Upload Zone - Now First */}
        {!currentDiagnosis && (
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardContent className="p-6 md:p-8">
                {error && (
                  <div
                    className="mb-6 rounded-lg border border-destructive bg-destructive/10 p-4"
                    data-testid="alert-error"
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      <p className="text-sm font-medium text-destructive">
                        {error}
                      </p>
                    </div>
                  </div>
                )}
                {!selectedFile ? (
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex h-96 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
                      isDragging
                        ? "border-primary bg-primary/5"
                        : "border-border hover-elevate"
                    }`}
                    data-testid="dropzone-upload"
                  >
                    <Upload className="mb-4 h-16 w-16 text-muted-foreground" />
                    <p className="mb-2 text-xl font-semibold text-foreground">
                      Drag and drop plant image
                    </p>
                    <p className="mb-6 text-muted-foreground">
                      or click to browse files
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button variant="default" data-testid="button-browse">
                        <Upload className="mr-2 h-4 w-4" />
                        Browse Files
                      </Button>
                      <Button variant="outline" data-testid="button-camera">
                        <Camera className="mr-2 h-4 w-4" />
                        Use Camera
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      data-testid="input-file"
                    />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex justify-center">
                      <img
                        src={imagePreview!}
                        alt="Selected plant"
                        className="max-h-96 rounded-lg object-contain"
                        data-testid="img-preview"
                      />
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                      <Button
                        variant="outline"
                        onClick={goBack}
                        disabled={analyzing}
                        size="lg"
                        data-testid="button-back-upload"
                      >
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        Back
                      </Button>
                      <Button
                        onClick={analyzeImage}
                        disabled={analyzing}
                        size="lg"
                        data-testid="button-analyze"
                      >
                        {analyzing ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 h-5 w-5" />
                            Analyze Plant
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={resetAnalysis}
                        disabled={analyzing}
                        size="lg"
                        data-testid="button-change"
                      >
                        Change Image
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Hero Section - Now Second (below upload) */}
        <AnimatePresence>
          {!selectedFile && !currentDiagnosis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mt-12 text-center"
            >
              <h2 className="mb-4 font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                AI & Deep Learning Models Used
              </h2>
              <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground md:text-xl">
                Upload a photo of your plant to get instant disease diagnosis,
                expert treatment recommendations, and prevention tips
              </p>

              {/* Feature Cards */}
              <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
                <Card className="hover-elevate" data-testid="card-feature-diagnosis">
                  <CardHeader>
                    <div className="mb-4 flex justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">Instant Diagnosis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Get immediate deep learning-powered analysis of your plant's health
                      with detailed disease identification
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="card-feature-treatment">
                  <CardHeader>
                    <div className="mb-4 flex justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-chart-2/10">
                        <Shield className="h-8 w-8 text-chart-2" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">Expert Treatment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Receive step-by-step treatment recommendations from our
                      comprehensive plant care database
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="card-feature-prevention">
                  <CardHeader>
                    <div className="mb-4 flex justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-chart-3/10">
                        <Heart className="h-8 w-8 text-chart-3" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">Prevention Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Learn how to prevent future diseases and maintain
                      optimal plant health
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        <AnimatePresence>
          {analyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
            >
              <Card className="w-full max-w-md">
                <CardContent className="p-8 text-center">
                  <div className="mb-6 flex justify-center">
                    <div className="relative">
                      <Leaf className="h-16 w-16 animate-pulse text-primary" />
                      <Loader2 className="absolute -right-2 -top-2 h-8 w-8 animate-spin text-chart-2" />
                    </div>
                  </div>
                  <h3 className="mb-2 text-2xl font-semibold">
                    Analyzing your plant...
                  </h3>
                  <p className="text-muted-foreground">
                    Our deep learning model is examining the image for disease indicators
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Diagnosis Results */}
        <AnimatePresence>
          {currentDiagnosis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-4xl space-y-6"
            >
              {/* Back Button at top of results */}
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={goBack}
                  data-testid="button-back-results"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <h2 className="text-2xl font-bold">Diagnosis Results</h2>
              </div>

              {/* Image and Main Result */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card data-testid="card-result-image">
                  <CardContent className="p-6">
                    <img
                      src={imagePreview!}
                      alt="Analyzed plant"
                      className="w-full rounded-lg object-cover"
                      data-testid="img-result"
                    />
                  </CardContent>
                </Card>

                <Card
                  className={
                    currentDiagnosis.isHealthy
                      ? "border-chart-3 bg-chart-3/5"
                      : "border-chart-5 bg-chart-5/5"
                  }
                  data-testid="card-result-summary"
                >
                  <CardContent className="flex h-full flex-col justify-center p-8">
                    <div className="mb-6 flex justify-center">
                      {currentDiagnosis.isHealthy ? (
                        <CheckCircle2 className="h-20 w-20 text-chart-3" />
                      ) : (
                        <AlertCircle className="h-20 w-20 text-chart-5" />
                      )}
                    </div>
                    <h3
                      className="mb-2 text-center text-3xl font-bold"
                      data-testid="text-diagnosis-title"
                    >
                      {currentDiagnosis.isHealthy
                        ? "Healthy Plant"
                        : currentDiagnosis.diseaseName}
                    </h3>
                    <p className="mb-4 text-center text-lg text-muted-foreground">
                      {currentDiagnosis.plantType}
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Confidence:</span>
                        <Badge variant="secondary" data-testid="badge-confidence">
                          {currentDiagnosis.confidence}%
                        </Badge>
                      </div>
                      <Progress
                        value={currentDiagnosis.confidence}
                        className="h-2"
                      />
                      {currentDiagnosis.severity && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Severity:</span>
                          <Badge
                            variant={getSeverityBadgeVariant(
                              currentDiagnosis.severity
                            )}
                            data-testid="badge-severity"
                          >
                            {currentDiagnosis.severity}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Description */}
              <Card data-testid="card-description">
                <CardHeader>
                  <CardTitle>Analysis Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground" data-testid="text-description">
                    {currentDiagnosis.description}
                  </p>
                </CardContent>
              </Card>

              {/* Symptoms (if diseased) */}
              {!currentDiagnosis.isHealthy &&
                currentDiagnosis.symptoms &&
                currentDiagnosis.symptoms.length > 0 && (
                  <Card data-testid="card-symptoms">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-chart-5" />
                        Symptoms Identified
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2" data-testid="list-symptoms">
                        {currentDiagnosis.symptoms.map((symptom, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-chart-5" />
                            <span className="text-muted-foreground">
                              {symptom}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

              {/* Treatment */}
              {currentDiagnosis.treatment &&
                currentDiagnosis.treatment.length > 0 && (
                  <Card data-testid="card-treatment">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-chart-2" />
                        Treatment Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ol className="space-y-3" data-testid="list-treatment">
                        {currentDiagnosis.treatment.map((step, idx) => (
                          <li key={idx} className="flex gap-3">
                            <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-chart-2/10 text-sm font-semibold text-chart-2">
                              {idx + 1}
                            </div>
                            <span className="pt-0.5 text-muted-foreground">
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </CardContent>
                  </Card>
                )}

              {/* Prevention Tips */}
              {currentDiagnosis.preventionTips &&
                currentDiagnosis.preventionTips.length > 0 && (
                  <Card data-testid="card-prevention-tips">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Heart className="h-5 w-5 text-chart-3" />
                        Prevention Tips
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2" data-testid="list-prevention">
                        {currentDiagnosis.preventionTips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Heart className="mt-0.5 h-4 w-4 flex-shrink-0 text-chart-3" />
                            <span className="text-muted-foreground">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

              {/* New Analysis Button */}
              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={goBack}
                  size="lg"
                  data-testid="button-back-bottom"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back
                </Button>
                <Button
                  onClick={resetAnalysis}
                  size="lg"
                  data-testid="button-new-analysis"
                >
                  <Leaf className="mr-2 h-5 w-5" />
                  Analyze Another Plant
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recent Diagnoses */}
        {diagnoses.length > 0 && !analyzing && (
          <div className="mt-16">
            <h2 className="mb-6 text-center text-3xl font-bold">
              Recent Diagnoses
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {diagnoses.slice(0, 6).map((diagnosis) => (
                <Card key={diagnosis.id} className="hover-elevate" data-testid={`card-diagnosis-${diagnosis.id}`}>
                  <CardContent className="p-4">
                    <div className="mb-3 aspect-square overflow-hidden rounded-lg">
                      <img
                        src={diagnosis.imageUrl}
                        alt={diagnosis.plantType}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold">{diagnosis.plantType}</h3>
                      <div className="flex items-center gap-2">
                        {diagnosis.isHealthy ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-chart-3" />
                            <span className="text-sm text-muted-foreground">
                              Healthy
                            </span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="h-4 w-4 text-chart-5" />
                            <span className="text-sm text-muted-foreground">
                              {diagnosis.diseaseName}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(diagnosis.analyzedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Capstone Project Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
            data-testid="modal-backdrop"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              data-testid="modal-content"
            >
              <Card className="w-full max-w-md">
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <CardTitle>Final Year Project</CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowModal(false)}
                      data-testid="button-close-modal"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="mb-2 font-semibold">Project Title</h3>
                    <p className="text-muted-foreground">
                      Deep Learning-Powered Plant Disease Detection System
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">Description</h3>
                    <p className="text-muted-foreground">
                      An intelligent web application that uses deep learning models
                      to detect plant diseases from images,
                      providing instant diagnosis and expert treatment
                      recommendations to help gardeners and farmers maintain
                      healthy plants.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">React</Badge>
                      <Badge variant="secondary">TypeScript</Badge>
                      <Badge variant="secondary">Deep Learning</Badge>
                      <Badge variant="secondary">Tailwind CSS</Badge>
                      <Badge variant="secondary">Express.js</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
