"use client";

import { useEffect } from "react";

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

interface ReportPreviewModalProps {
  onClose: () => void;
  data: ReportData;
  fileName: string;
  onDownload: () => void;
}

export default function ReportPreviewModal({
  onClose,
  data,
  fileName,
  onDownload,
}: ReportPreviewModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const formatCurrency = (value: number | string) => {
    if (value === "N/A" || !value) return "N/A";
    const num = typeof value === "string" ? parseFloat(value) : value;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(num);
  };

  const getDecisionColor = () => {
    if (data.decision.recommendation === "Approve") return "text-green-400";
    if (data.decision.recommendation === "Review") return "text-yellow-400";
    return "text-red-400";
  };

  const getDecisionBg = () => {
    if (data.decision.recommendation === "Approve") return "bg-green-500/10 border-green-500/30";
    if (data.decision.recommendation === "Review") return "bg-yellow-500/10 border-yellow-500/30";
    return "bg-red-500/10 border-red-500/30";
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in-up">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Executive Report Preview</h2>
              <p className="text-slate-400 text-sm">{fileName}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content - PDF Style */}
        <div className="overflow-y-auto max-h-[calc(90vh-180px)] px-8 py-6 space-y-6">
          {/* Report Header */}
          <div className="bg-blue-500/10 border border-slate-700/50 rounded-2xl p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-white">FinSight AI</h1>
            </div>
            <h2 className="text-xl font-semibold text-slate-300 mb-2">Financial Analysis Report</h2>
            <p className="text-slate-400 text-sm">Generated on {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
          </div>

          {/* Section Separator */}
          <div className="border-t border-slate-700/50 my-6" />

          {/* Underwriting Decision - Highlighted */}
          <div className={`${getDecisionBg()} border rounded-2xl p-6`}>
            <div className="flex items-center gap-3 mb-4">
              <svg className={`w-6 h-6 ${getDecisionColor()}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-bold text-white">Underwriting Decision</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-semibold">Recommendation:</span>
                <span className={`text-2xl font-bold ${getDecisionColor()}`}>
                  {data.decision.recommendation.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-semibold">Confidence:</span>
                <span className="text-xl font-bold text-white">{data.decision.confidence}%</span>
              </div>
              <div className="pt-3 border-t border-slate-700/50">
                <p className="text-slate-300 leading-relaxed">{data.decision.justification}</p>
              </div>
            </div>
          </div>

          {/* Section Separator */}
          <div className="border-t border-slate-700/50 my-6" />

          {/* Financial Summary */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Financial Summary
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <p className="text-slate-400 text-sm mb-1">Total Income</p>
                <p className="text-2xl font-bold text-green-400">{formatCurrency(data.total_income)}</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <p className="text-slate-400 text-sm mb-1">Total Expenses</p>
                <p className="text-2xl font-bold text-red-400">{formatCurrency(data.total_expenses)}</p>
              </div>
            </div>
          </div>

          {/* Section Separator */}
          <div className="border-t border-slate-700/50 my-6" />

          {/* Risk Assessment */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Risk Assessment
            </h3>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300 font-semibold">Risk Score:</span>
                <span className="text-2xl font-bold text-yellow-400">{data.risk_score}/100</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300 font-semibold">Risk Level:</span>
                <span className={`text-xl font-bold ${
                  data.risk_level === "Low" ? "text-green-400" :
                  data.risk_level === "Medium" ? "text-yellow-400" : "text-red-400"
                }`}>{data.risk_level}</span>
              </div>
            </div>
            {data.risk_reasons && data.risk_reasons.length > 0 && (
              <div className="space-y-2">
                <p className="text-slate-400 text-sm font-semibold mb-2">Key Risk Factors:</p>
                {data.risk_reasons.map((reason, index) => (
                  <div key={index} className="flex items-start gap-2 text-slate-300 text-sm">
                    <span className="text-yellow-400 mt-1">•</span>
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section Separator */}
          <div className="border-t border-slate-700/50 my-6" />

          {/* Categories */}
          {data.major_categories && data.major_categories.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Major Categories
              </h3>
              <div className="space-y-2">
                {data.major_categories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <span className="text-slate-300 font-medium">{category.name}</span>
                    <span className="text-white font-bold">{formatCurrency(category.amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section Separator */}
          {data.compliance_flags && data.compliance_flags.length > 0 && (
            <>
              <div className="border-t border-slate-700/50 my-6" />
              
              {/* Compliance */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Compliance Flags
                </h3>
                <div className="space-y-2">
                  {data.compliance_flags.map((flag, index) => (
                    <div key={index} className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                      <span className="text-slate-300 text-sm">{flag.issue}</span>
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        flag.severity === "Low" ? "bg-green-500/20 text-green-400" :
                        flag.severity === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-red-500/20 text-red-400"
                      }`}>{flag.severity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Section Separator */}
          <div className="border-t border-slate-700/50 my-6" />

          {/* AI Summary */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              AI Analysis Summary
            </h3>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <p className="text-slate-300 leading-relaxed">{data.summary}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-slate-700/50 pt-6 mt-6">
            <div className="text-center space-y-1">
              <p className="text-slate-500 text-xs">
                This report was generated by FinSight AI • Confidential and Proprietary
              </p>
              <p className="text-slate-600 text-xs">
                Developed by M Navaneet | imnavaneeth8770@gmail.com
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-slate-950/90 backdrop-blur-xl border-t border-slate-800 px-8 py-6">
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all duration-200 hover:scale-[1.02]"
            >
              Close Preview
            </button>
            <button
              onClick={() => {
                onDownload();
                onClose();
              }}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 shadow-lg hover:shadow-2xl hover:shadow-blue-500/30 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
