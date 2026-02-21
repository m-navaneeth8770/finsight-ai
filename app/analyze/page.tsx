"use client";

import { useState, useEffect } from "react";
import FileUpload from "../components/FileUpload";
import LoadingIndicator from "../components/LoadingIndicator";
import AnalysisResults from "../components/AnalysisResults";
import ChatInterface from "../components/ChatInterface";
import ReportGenerator from "../components/ReportGenerator";
import Button from "../components/Button";
import { useRouter } from "next/navigation";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface AnalysisData {
  total_income: number | string;
  total_expenses: number | string;
  major_categories: Array<{ name: string; amount: number | string }>;
  anomalies: string[];
  summary: string;
  risk_flags: string[];
  risk_score: number;
  risk_level: "Low" | "Medium" | "High";
  risk_reasons: string[];
  compliance_flags: Array<{
    issue: string;
    severity: "Low" | "Medium" | "High";
  }>;
  document_summaries?: Array<{
    file_name: string;
    summary: string;
  }>;
  decision: {
    recommendation: "Approve" | "Review" | "Reject";
    confidence: number;
    justification: string;
  };
}

interface DocumentData {
  fileName: string;
  mimeType: string;
  base64Data: string;
}

export default function AnalyzePage() {
  const router = useRouter();
  const resultsSection = useScrollReveal();
  const chatSection = useScrollReveal();
  const [isLoading, setIsLoading] = useState(false);
  const [documents, setDocuments] = useState<DocumentData[]>([]);
  const [error, setError] = useState<string>("");
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [timeoutWarning, setTimeoutWarning] = useState(false);

  // Debug: Log state changes
  useEffect(() => {
    console.log("=== State Change Detected ===");
    console.log("analysisData:", analysisData);
    console.log("isAnalyzing:", isAnalyzing);
    console.log("documents count:", documents.length);
    console.log("error:", error);
  }, [analysisData, isAnalyzing, documents, error]);

  const handleFileUpload = async (files: File[]) => {
    console.log("File upload started, files:", files.length);
    setIsLoading(true);
    setError("");
    setAnalysisData(null);
    setShowChat(false);

    try {
      const extractedDocs: DocumentData[] = [];

      for (const file of files) {
        console.log("Processing file:", file.name, "Type:", file.type, "Size:", file.size);
        
        // Convert file to base64
        const arrayBuffer = await file.arrayBuffer();
        const base64Data = Buffer.from(arrayBuffer).toString('base64');

        extractedDocs.push({
          fileName: file.name,
          mimeType: file.type,
          base64Data,
        });
        
        console.log("File processed:", file.name, "Base64 length:", base64Data.length);
      }

      console.log("All files processed successfully:", extractedDocs.length);
      setDocuments(extractedDocs);
    } catch (err) {
      console.error("File upload error:", err);
      const errorMessage = err instanceof Error ? err.message : "An error occurred during file upload";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
      console.log("File upload completed");
    }
  };

  const handleAnalyze = async () => {
    if (documents.length === 0) {
      console.error("No documents to analyze");
      return;
    }

    console.log("Starting analysis for", documents.length, "document(s)");
    setIsAnalyzing(true);
    setError("");
    setTimeoutWarning(false);

    // Set timeout warning after 10 seconds
    const timeoutId = setTimeout(() => {
      console.warn("Analysis taking longer than expected");
      setTimeoutWarning(true);
    }, 10000);

    try {
      console.log("Sending request to /api/analyze");
      
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ documents }),
      });

      console.log("Response status:", response.status);
      console.log("Response ok:", response.ok);

      // Try to parse JSON response
      let data;
      try {
        const responseText = await response.text();
        console.log("Raw response:", responseText.substring(0, 500)); // Log first 500 chars
        
        data = JSON.parse(responseText);
        console.log("Parsed response data:", data);
      } catch (parseError) {
        console.error("Failed to parse JSON response:", parseError);
        throw new Error("Invalid response from server. Please try again.");
      }

      // Check if response is ok
      if (!response.ok) {
        console.error("API error:", data.error || "Unknown error");
        throw new Error(data.error || `Server error: ${response.status}`);
      }

      // Validate analysis data
      if (!data.analysis) {
        console.error("No analysis data in response:", data);
        throw new Error("Invalid response format: missing analysis data");
      }

      console.log("Analysis data received:", data.analysis);
      console.log("Analysis data structure:", JSON.stringify(data.analysis, null, 2));
      console.log("Setting analysis data to state");
      
      // Store only the analysis object (not the wrapper)
      setAnalysisData(data.analysis);
      setShowChat(true);
      
      console.log("Analysis complete, state updated");
      console.log("analysisData should now be:", data.analysis);
    } catch (err) {
      console.error("Analysis error:", err);
      const errorMessage = err instanceof Error ? err.message : "Analysis failed. Please try again.";
      setError(errorMessage);
      setAnalysisData(null);
      setShowChat(false);
    } finally {
      clearTimeout(timeoutId);
      setIsAnalyzing(false);
      setTimeoutWarning(false);
      console.log("Analysis process completed, loading state reset");
    }
  };

  const handleReset = () => {
    console.log("Resetting analyze page");
    setDocuments([]);
    setAnalysisData(null);
    setError("");
    setShowChat(false);
    setTimeoutWarning(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        {/* Header */}
        <div className="mb-12 animate-fade-in-up">
          <Button
            variant="outline"
            onClick={() => router.push("/")}
            className="mb-8"
          >
            ← Back to Home
          </Button>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-blue-400">
            Analyze Documents
          </h1>
          <p className="text-slate-300 text-xl max-w-2xl">
            Upload one or more financial documents to extract and analyze their content with AI-powered insights
          </p>
        </div>

        {/* Upload Section */}
        <div className="max-w-6xl mx-auto">
          {/* Always show FileUpload if no documents and no analysis */}
          {!isLoading && !isAnalyzing && documents.length === 0 && !analysisData && (
            <div>
              <FileUpload onFileUpload={handleFileUpload} isLoading={isLoading} />
            </div>
          )}

          {/* Loading State */}
          {(isLoading || isAnalyzing) && (
            <div className="mt-8">
              <LoadingIndicator />
              {isAnalyzing && (
                <div className="text-center mt-4 space-y-2">
                  <p className="text-slate-400">
                    AI is analyzing your documents...
                  </p>
                  {timeoutWarning && (
                    <p className="text-yellow-400 text-sm">
                      Analysis taking longer than expected. Please wait...
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="mt-8 p-6 bg-red-500/10 border border-red-500/30 rounded-2xl">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <p className="text-red-400 font-semibold mb-2">Analysis Error</p>
                  <p className="text-red-300">{error}</p>
                  <button
                    onClick={() => setError("")}
                    className="mt-3 text-sm text-red-400 hover:text-red-300 underline"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Extracted Documents Preview */}
          {documents.length > 0 && !analysisData && !isLoading && !isAnalyzing && (
            <div className="mt-8">
              <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Ready to Analyze ({documents.length} document{documents.length > 1 ? 's' : ''})
                  </h2>
                </div>
                <div className="space-y-3 mb-6">
                  {documents.map((doc, index) => (
                    <div key={index} className="bg-slate-950/80 backdrop-blur-sm rounded-xl p-5 border border-slate-800 hover:border-slate-700 transition-all duration-200 hover:scale-[1.01]">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500/10 rounded-xl">
                          <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-white font-semibold text-lg">{doc.fileName}</p>
                          <p className="text-slate-400 text-sm">{doc.mimeType}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Button variant="primary" onClick={handleAnalyze}>
                    Analyze with AI →
                  </Button>
                  <Button variant="outline" onClick={handleReset}>
                    Upload Different Files
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Analysis Results and Chat */}
          {analysisData !== null && !isAnalyzing && (
            <div className="mt-12 space-y-8">
              {/* Report Download Button */}
              <div className="flex justify-end">
                <ReportGenerator 
                  data={analysisData}
                  fileName={documents.length > 1 ? `${documents.length} documents` : documents[0]?.fileName || "Document"}
                />
              </div>

              <AnalysisResults 
                data={analysisData} 
                fileName={documents.length > 1 ? `${documents.length} documents` : documents[0]?.fileName || "Document"}
              />
              
              {/* Chat Interface */}
              {showChat && (
                <div className="mt-8">
                  <ChatInterface
                    documentText="[Document content analyzed via multimodal AI]"
                    fileName={documents.length > 1 ? `${documents.length} documents` : documents[0]?.fileName || "Document"}
                  />
                </div>
              )}

              <div className="flex gap-4">
                <Button variant="outline" onClick={handleReset}>
                  Analyze Different Documents
                </Button>
              </div>
            </div>
          )}

          {/* Fallback if data exists but not rendering */}
          {analysisData !== null && isAnalyzing && (
            <div className="mt-8 p-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl">
              <p className="text-blue-400">Analysis data received, but still in analyzing state...</p>
            </div>
          )}

          {/* Show message if no results */}
          {analysisData === null && documents.length > 0 && !isAnalyzing && !isLoading && (
            <div className="mt-8 p-6 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl">
              <p className="text-yellow-400">Documents uploaded but no analysis results yet. Click "Analyze with AI" to start.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
