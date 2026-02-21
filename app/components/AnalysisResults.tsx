"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import RiskScoreCircular from "./RiskScoreCircular";

// Dynamically import charts to avoid SSR issues
const ExpensePieChart = dynamic(() => import("./ExpensePieChart"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
    </div>
  ),
});

const IncomeExpenseBarChart = dynamic(() => import("./IncomeExpenseBarChart"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
    </div>
  ),
});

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

interface AnalysisResultsProps {
  data: AnalysisData;
  fileName: string;
}

export default function AnalysisResults({ data, fileName }: AnalysisResultsProps) {
  const [copied, setCopied] = useState(false);

  const formatCurrency = (value: number | string) => {
    if (value === "N/A" || !value) return "N/A";
    const num = typeof value === "string" ? parseFloat(value) : value;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(num);
  };

  const calculateNetBalance = () => {
    const income = typeof data.total_income === "string" ? 0 : data.total_income;
    const expenses = typeof data.total_expenses === "string" ? 0 : data.total_expenses;
    return income - expenses;
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(data.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const getCategoryIcon = (categoryName: string) => {
    const name = categoryName.toLowerCase();
    if (name.includes("salary") || name.includes("income")) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    } else if (name.includes("rent") || name.includes("housing")) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      );
    } else if (name.includes("food") || name.includes("grocery")) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      );
    } else if (name.includes("transport") || name.includes("travel")) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      );
    } else if (name.includes("utility") || name.includes("utilities")) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    }
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  };

  const netBalance = calculateNetBalance();

  const getRiskColor = () => {
    if (data.risk_level === "Low") return "green";
    if (data.risk_level === "Medium") return "yellow";
    return "red";
  };

  const getRiskColorClasses = () => {
    if (data.risk_level === "Low") {
      return {
        bg: "from-green-500/10 to-green-600/5",
        border: "border-green-500/30",
        text: "text-green-400",
        progress: "bg-green-500",
      };
    }
    if (data.risk_level === "Medium") {
      return {
        bg: "from-yellow-500/10 to-yellow-600/5",
        border: "border-yellow-500/30",
        text: "text-yellow-400",
        progress: "bg-yellow-500",
      };
    }
    return {
      bg: "from-red-500/10 to-red-600/5",
      border: "border-red-500/30",
      text: "text-red-400",
      progress: "bg-red-500",
    };
  };

  const riskColors = getRiskColorClasses();

  const getDecisionColors = () => {
    if (data.decision.recommendation === "Approve") {
      return {
        bg: "from-green-500/20 to-green-600/10",
        border: "border-green-500/40",
        text: "text-green-400",
        badge: "bg-green-500/30 text-green-300 border-green-500/50",
        icon: "text-green-400",
      };
    } else if (data.decision.recommendation === "Review") {
      return {
        bg: "from-yellow-500/20 to-yellow-600/10",
        border: "border-yellow-500/40",
        text: "text-yellow-400",
        badge: "bg-yellow-500/30 text-yellow-300 border-yellow-500/50",
        icon: "text-yellow-400",
      };
    } else {
      return {
        bg: "from-red-500/20 to-red-600/10",
        border: "border-red-500/40",
        text: "text-red-400",
        badge: "bg-red-500/30 text-red-300 border-red-500/50",
        icon: "text-red-400",
      };
    }
  };

  const decisionColors = getDecisionColors();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-3">Financial Insights Dashboard</h2>
        <p className="text-slate-400 text-lg">{fileName}</p>
      </div>

      {/* AI Decision Card */}
      <div className={`bg-gradient-to-br ${decisionColors.bg} backdrop-blur-xl border ${decisionColors.border} rounded-2xl p-10 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-[1.01]`}>
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full bg-slate-900/50 ${decisionColors.icon}`}>
              {data.decision.recommendation === "Approve" ? (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : data.decision.recommendation === "Review" ? (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              ) : (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Underwriting Decision</h3>
              <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border ${decisionColors.badge}`}>
                {data.decision.recommendation.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-sm mb-1">Confidence</p>
            <p className={`text-4xl font-bold ${decisionColors.text}`}>
              {data.decision.confidence}%
            </p>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="mb-6">
          <div className="w-full bg-slate-900/50 rounded-full h-4 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ease-out ${
                data.decision.recommendation === "Approve"
                  ? "bg-green-500"
                  : data.decision.recommendation === "Review"
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
              style={{ width: `${data.decision.confidence}%` }}
            ></div>
          </div>
        </div>

        {/* Justification */}
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-800">
          <p className="text-white font-semibold mb-2">Decision Rationale:</p>
          <p className="text-slate-300 leading-relaxed">{data.decision.justification}</p>
        </div>
      </div>

      {/* Risk Score Card - Circular Progress */}
      <div className={`bg-gradient-to-br ${riskColors.bg} backdrop-blur-xl border ${riskColors.border} rounded-2xl p-12 shadow-2xl hover:shadow-3xl transition-all duration-300`}>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Circular Risk Score */}
          <div className="flex-shrink-0">
            <RiskScoreCircular score={data.risk_score} size={280} strokeWidth={20} animated={true} />
          </div>

          {/* Risk Details */}
          <div className="flex-1 space-y-6 w-full">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 ${riskColors.text} bg-slate-900/50 rounded-xl`}>
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white">Financial Risk Assessment</h3>
              </div>
              <p className="text-slate-400 text-lg">
                Comprehensive analysis of financial health and risk indicators
              </p>
            </div>

            {/* Risk Reasons */}
            {data.risk_reasons && data.risk_reasons.length > 0 && (
              <div className="space-y-3">
                <p className="text-white font-bold text-lg mb-3">Key Risk Factors:</p>
                {data.risk_reasons.map((reason, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                    <div className={`p-2 ${riskColors.text} bg-slate-900/50 rounded-lg flex-shrink-0`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-slate-300 text-lg leading-relaxed">{reason}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Risk Level Badge */}
            <div className="flex items-center gap-3 pt-4">
              <span className="text-slate-400 font-semibold">Risk Classification:</span>
              <span className={`px-6 py-3 rounded-xl text-lg font-bold border-2 ${
                data.risk_level === "Low"
                  ? "bg-green-500/20 text-green-400 border-green-500/50"
                  : data.risk_level === "Medium"
                  ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
                  : "bg-red-500/20 text-red-400 border-red-500/50"
              }`}>
                {data.risk_level.toUpperCase()} RISK
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Income vs Expenses Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold text-white">Total Income</h3>
            <div className="p-3 bg-green-500/10 rounded-xl">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
              </svg>
            </div>
          </div>
          <p className="text-4xl font-bold text-green-400">
            {formatCurrency(data.total_income)}
          </p>
        </div>

        <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 backdrop-blur-xl border border-red-500/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold text-white">Total Expenses</h3>
            <div className="p-3 bg-red-500/10 rounded-xl">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
              </svg>
            </div>
          </div>
          <p className="text-4xl font-bold text-red-400">
            {formatCurrency(data.total_expenses)}
          </p>
        </div>

        <div className={`bg-gradient-to-br ${netBalance >= 0 ? 'from-blue-500/10 to-blue-600/5 border-blue-500/30' : 'from-orange-500/10 to-orange-600/5 border-orange-500/30'} backdrop-blur-xl border rounded-2xl p-8 shadow-xl hover:shadow-2xl ${netBalance >= 0 ? 'hover:shadow-blue-500/10' : 'hover:shadow-orange-500/10'} transition-all duration-300 hover:scale-[1.02]`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold text-white">Net Balance</h3>
            <div className={`p-3 ${netBalance >= 0 ? 'bg-blue-500/10' : 'bg-orange-500/10'} rounded-xl`}>
              <svg className={`w-8 h-8 ${netBalance >= 0 ? 'text-blue-500' : 'text-orange-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 0v6m0-6L9 13" />
              </svg>
            </div>
          </div>
          <p className={`text-4xl font-bold ${netBalance >= 0 ? 'text-blue-400' : 'text-orange-400'}`}>
            {formatCurrency(netBalance)}
          </p>
        </div>
      </div>

      {/* AI Summary Section */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8 shadow-2xl hover:shadow-3xl hover:shadow-purple-500/10 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white">AI-Generated Summary</h3>
          </div>
          <button
            onClick={handleCopySummary}
            className="flex items-center gap-2 px-5 py-3 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 rounded-xl text-purple-300 font-semibold transition-all duration-200 hover:scale-105"
          >
            {copied ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
        <p className="text-slate-300 leading-relaxed text-lg">{data.summary}</p>
      </div>

      {/* Major Categories Breakdown */}
      {data.major_categories && data.major_categories.length > 0 && (
        <>
          {/* Per-Document Summaries */}
          {data.document_summaries && data.document_summaries.length > 0 && (
            <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Document Summaries</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {data.document_summaries.map((doc, index) => (
                  <div
                    key={index}
                    className="p-6 bg-slate-950/80 backdrop-blur-sm rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-200 hover:scale-[1.02]"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <h4 className="text-white font-bold">{doc.file_name}</h4>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{doc.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Income vs Expenses Bar Chart */}
            <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl hover:shadow-3xl hover:shadow-blue-500/5 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Income vs Expenses</h3>
              </div>
              <div className="h-64">
                <IncomeExpenseBarChart
                  income={data.total_income}
                  expenses={data.total_expenses}
                />
              </div>
            </div>

            {/* Expense Categories Pie Chart */}
            <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl hover:shadow-3xl hover:shadow-purple-500/5 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-500/10 rounded-xl">
                  <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Category Distribution</h3>
              </div>
              <div className="h-64">
                <ExpensePieChart categories={data.major_categories} />
              </div>
            </div>
          </div>

          {/* Categories List */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Category Details</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.major_categories.map((category, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-6 bg-slate-950/80 backdrop-blur-sm rounded-xl hover:bg-slate-900/80 transition-all duration-200 border border-slate-800 hover:border-slate-700 hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-800 rounded-xl text-slate-400">
                      {getCategoryIcon(category.name)}
                    </div>
                    <span className="text-slate-300 font-semibold text-lg">{category.name}</span>
                  </div>
                  <span className="text-white font-bold text-xl">
                    {formatCurrency(category.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Risk Flags Section */}
      {data.risk_flags && data.risk_flags.length > 0 && (
        <div className="bg-red-500/10 backdrop-blur-xl border border-red-500/30 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-red-500/10 rounded-xl">
              <svg className="w-7 h-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-red-400">Risk Flags</h3>
          </div>
          <div className="space-y-4">
            {data.risk_flags.map((flag, index) => (
              <div key={index} className="flex items-start gap-4 p-5 bg-red-500/5 backdrop-blur-sm rounded-xl border border-red-500/20 hover:border-red-500/30 transition-all duration-200">
                <svg className="w-6 h-6 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-red-300 text-lg">{flag}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Anomalies Section */}
      {data.anomalies && data.anomalies.length > 0 && (
        <div className="bg-yellow-500/10 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-yellow-500/10 rounded-xl">
              <svg className="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-yellow-400">Anomalies Detected</h3>
          </div>
          <div className="space-y-4">
            {data.anomalies.map((anomaly, index) => (
              <div key={index} className="flex items-start gap-4 p-5 bg-yellow-500/5 backdrop-blur-sm rounded-xl border border-yellow-500/20 hover:border-yellow-500/30 transition-all duration-200">
                <svg className="w-6 h-6 text-yellow-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span className="text-yellow-300 text-lg">{anomaly}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Compliance Flags Section */}
      {data.compliance_flags && data.compliance_flags.length > 0 && (
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white">Compliance Analysis</h3>
          </div>
          <div className="space-y-4">
            {data.compliance_flags.map((flag, index) => {
              const getSeverityBadge = (severity: "Low" | "Medium" | "High") => {
                if (severity === "Low") {
                  return "bg-green-500/20 text-green-400 border-green-500/40";
                } else if (severity === "Medium") {
                  return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40";
                } else {
                  return "bg-red-500/20 text-red-400 border-red-500/40";
                }
              };

              return (
                <div key={index} className="flex items-start justify-between gap-5 p-6 bg-slate-950/80 backdrop-blur-sm rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-200 hover:scale-[1.01]">
                  <div className="flex items-start gap-4 flex-1">
                    <svg className="w-6 h-6 text-slate-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span className="text-slate-300 text-lg">{flag.issue}</span>
                  </div>
                  <span className={`px-4 py-2 rounded-xl text-sm font-bold border ${getSeverityBadge(flag.severity)} whitespace-nowrap`}>
                    {flag.severity}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
