"use client";

import { useState } from "react";
import ReportPreviewModal from "./ReportPreviewModal";

interface ReportData {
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

interface ReportGeneratorProps {
  data: ReportData;
  fileName: string;
}

export default function ReportGenerator({ data, fileName }: ReportGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handlePreview = () => {
    setShowPreview(true);
  };

  const handleClosePreview = () => {
    setShowPreview(false);
  };

  const generateReport = async () => {
    setIsGenerating(true);

    try {
      // Dynamic import to avoid SSR issues
      const jsPDF = (await import("jspdf")).default;
      const doc = new jsPDF();

      let yPos = 20;
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - 2 * margin;

      // Helper function to add text with word wrap
      const addText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 10) => {
        doc.setFontSize(fontSize);
        const lines = doc.splitTextToSize(text, maxWidth);
        doc.text(lines, x, y);
        return y + lines.length * (fontSize * 0.5);
      };

      // Helper to check if we need a new page
      const checkNewPage = (requiredSpace: number) => {
        if (yPos + requiredSpace > 280) {
          doc.addPage();
          yPos = 20;
        }
      };

      // Header
      doc.setFillColor(59, 130, 246);
      doc.rect(0, 0, pageWidth, 40, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.text("FinSight AI", margin, 25);
      doc.setFontSize(12);
      doc.text("Executive Financial Report", margin, 33);

      yPos = 50;
      doc.setTextColor(0, 0, 0);

      // Document Info
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated: ${new Date().toLocaleString()}`, margin, yPos);
      yPos += 6;
      doc.text(`Document: ${fileName}`, margin, yPos);
      yPos += 15;

      // Decision Section
      doc.setFillColor(240, 240, 240);
      doc.rect(margin, yPos - 5, contentWidth, 35, "F");
      
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text("Underwriting Decision", margin + 5, yPos + 5);
      
      // Decision badge color
      if (data.decision.recommendation === "Approve") {
        doc.setFillColor(34, 197, 94);
      } else if (data.decision.recommendation === "Review") {
        doc.setFillColor(234, 179, 8);
      } else {
        doc.setFillColor(239, 68, 68);
      }
      doc.rect(margin + 5, yPos + 10, 30, 8, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(10);
      doc.text(data.decision.recommendation.toUpperCase(), margin + 7, yPos + 16);
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`Confidence: ${data.decision.confidence}%`, margin + 40, yPos + 16);
      
      yPos += 35;

      // Decision Justification
      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      yPos = addText(data.decision.justification, margin, yPos, contentWidth, 10);
      yPos += 15;

      checkNewPage(40);

      // Financial Summary
      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.text("Financial Summary", margin, yPos);
      yPos += 10;

      doc.setFontSize(10);
      const income = typeof data.total_income === "number" ? `$${data.total_income.toLocaleString()}` : data.total_income;
      const expenses = typeof data.total_expenses === "number" ? `$${data.total_expenses.toLocaleString()}` : data.total_expenses;
      
      doc.text(`Total Income: ${income}`, margin + 5, yPos);
      yPos += 6;
      doc.text(`Total Expenses: ${expenses}`, margin + 5, yPos);
      yPos += 15;

      checkNewPage(40);

      // Risk Assessment
      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.text("Risk Assessment", margin, yPos);
      yPos += 10;

      doc.setFontSize(10);
      doc.text(`Risk Score: ${data.risk_score}/100 (${data.risk_level} Risk)`, margin + 5, yPos);
      yPos += 10;

      if (data.risk_reasons && data.risk_reasons.length > 0) {
        doc.text("Risk Factors:", margin + 5, yPos);
        yPos += 6;
        data.risk_reasons.forEach((reason) => {
          checkNewPage(10);
          doc.text(`• ${reason}`, margin + 10, yPos);
          yPos += 6;
        });
      }
      yPos += 10;

      checkNewPage(40);

      // Major Categories
      if (data.major_categories && data.major_categories.length > 0) {
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text("Major Categories", margin, yPos);
        yPos += 10;

        doc.setFontSize(10);
        data.major_categories.forEach((cat) => {
          checkNewPage(10);
          const amount = typeof cat.amount === "number" ? `$${cat.amount.toLocaleString()}` : cat.amount;
          doc.text(`${cat.name}: ${amount}`, margin + 5, yPos);
          yPos += 6;
        });
        yPos += 10;
      }

      checkNewPage(40);

      // Compliance Flags
      if (data.compliance_flags && data.compliance_flags.length > 0) {
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text("Compliance Analysis", margin, yPos);
        yPos += 10;

        doc.setFontSize(10);
        data.compliance_flags.forEach((flag) => {
          checkNewPage(10);
          doc.text(`[${flag.severity}] ${flag.issue}`, margin + 5, yPos);
          yPos += 6;
        });
        yPos += 10;
      }

      checkNewPage(40);

      // AI Summary
      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.text("AI-Generated Summary", margin, yPos);
      yPos += 10;

      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      yPos = addText(data.summary, margin + 5, yPos, contentWidth - 10, 10);
      yPos += 15;

      // Document Summaries
      if (data.document_summaries && data.document_summaries.length > 0) {
        checkNewPage(40);
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text("Document Summaries", margin, yPos);
        yPos += 10;

        doc.setFontSize(10);
        data.document_summaries.forEach((docSum) => {
          checkNewPage(20);
          doc.setTextColor(0, 0, 0);
          doc.text(docSum.file_name, margin + 5, yPos);
          yPos += 6;
          doc.setTextColor(60, 60, 60);
          yPos = addText(docSum.summary, margin + 10, yPos, contentWidth - 15, 9);
          yPos += 8;
        });
      }

      // Footer on last page
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
          `Page ${i} of ${pageCount} | FinSight AI | Confidential`,
          pageWidth / 2,
          282,
          { align: "center" }
        );
        doc.setFontSize(7);
        doc.setTextColor(180, 180, 180);
        doc.text(
          `Developed by M Navaneet | imnavaneeth8770@gmail.com`,
          pageWidth / 2,
          287,
          { align: "center" }
        );
      }

      // Generate filename with timestamp
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, -5);
      const pdfFileName = `FinSight_Report_${timestamp}.pdf`;

      // Save the PDF
      doc.save(pdfFileName);
    } catch (error) {
      console.error("Error generating report:", error);
      alert("Failed to generate report. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <div className="flex gap-3">
        <button
          onClick={handlePreview}
          className="flex items-center gap-2 px-6 py-3 bg-slate-800/80 hover:bg-slate-700/80 text-white border border-slate-700/50 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Preview Report
        </button>

        <button
          onClick={generateReport}
          disabled={isGenerating}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Generating...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Report
            </>
          )}
        </button>
      </div>

      {showPreview && (
        <ReportPreviewModal
          data={data}
          fileName={fileName}
          onClose={handleClosePreview}
          onDownload={generateReport}
        />
      )}
    </>
  );
}
