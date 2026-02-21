"use client";

import DashboardLayout from "../components/DashboardLayout";
import RiskScoreCircular from "../components/RiskScoreCircular";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useScrollReveal } from "../hooks/useScrollReveal";

const ExpensePieChart = dynamic(() => import("../components/ExpensePieChart"), {
  ssr: false,
});

const IncomeExpenseBarChart = dynamic(() => import("../components/IncomeExpenseBarChart"), {
  ssr: false,
});

export default function DashboardPage() {
  const router = useRouter();
  const topSection = useScrollReveal();
  const financialSummary = useScrollReveal();
  const charts = useScrollReveal();
  const compliance = useScrollReveal();
  const aiSummary = useScrollReveal();

  // Sample demo data
  const demoData = {
    decision: {
      recommendation: "Approve" as const,
      confidence: 94,
      justification: "Strong financial health with stable income stream, low debt-to-income ratio, and consistent payment history. No red flags detected in compliance screening.",
    },
    risk_score: 28,
    risk_level: "Low" as const,
    risk_reasons: [
      "Stable employment history with consistent income",
      "Low debt-to-income ratio (22%)",
      "Excellent credit utilization (18%)",
    ],
    total_income: 125000,
    total_expenses: 48000,
    major_categories: [
      { name: "Housing", amount: 18000 },
      { name: "Transportation", amount: 8400 },
      { name: "Food & Dining", amount: 7200 },
      { name: "Utilities", amount: 4800 },
      { name: "Insurance", amount: 6000 },
      { name: "Other", amount: 3600 },
    ],
    compliance_flags: [
      { issue: "Income verification completed", severity: "Low" as const },
      { issue: "Credit check passed", severity: "Low" as const },
    ],
    risk_flags: [],
    summary: "Applicant demonstrates strong financial stability with annual income of $125,000 and well-managed expenses totaling $48,000. The debt-to-income ratio of 22% is well below the recommended threshold. Credit utilization at 18% indicates responsible credit management. Employment history shows 5+ years of stable income with consistent growth. No adverse findings in compliance screening.",
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const netBalance = demoData.total_income - demoData.total_expenses;

  const getDecisionColors = () => {
    if (demoData.decision.recommendation === "Approve") {
      return {
        bg: "from-green-500/20 to-green-600/10",
        border: "border-green-500/40",
        text: "text-green-400",
        badge: "bg-green-500/30 text-green-300 border-green-500/50",
      };
    }
    return {
      bg: "from-yellow-500/20 to-yellow-600/10",
      border: "border-yellow-500/40",
      text: "text-yellow-400",
      badge: "bg-yellow-500/30 text-yellow-300 border-yellow-500/50",
    };
  };

  const decisionColors = getDecisionColors();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Demo Mode Badge */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-4 text-center">
          <p className="text-blue-400 font-semibold">
            📊 Demo Mode – Sample Financial Data
          </p>
        </div>

        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-3">Financial Analysis Dashboard</h1>
          <p className="text-slate-300 text-lg">
            AI-powered underwriting decision and risk assessment
          </p>
        </div>

        {/* Top Section: Decision Card + Risk Score */}
        <div ref={topSection.ref} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* AI Decision Card */}
          <div className={`bg-gradient-to-br ${decisionColors.bg} backdrop-blur-xl border ${decisionColors.border} rounded-2xl p-8 shadow-2xl scroll-reveal delay-100 ${topSection.isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-full bg-slate-900/50 ${decisionColors.text}`}>
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Underwriting Decision</h3>
                  <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border ${decisionColors.badge}`}>
                    {demoData.decision.recommendation.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-sm mb-1">Confidence</p>
                <p className={`text-4xl font-bold ${decisionColors.text}`}>
                  {demoData.decision.confidence}%
                </p>
              </div>
            </div>

            <div className="mb-6">
              <div className="w-full bg-slate-900/50 rounded-full h-4 overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all duration-500 ease-out"
                  style={{ width: `${demoData.decision.confidence}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
              <p className="text-white font-semibold mb-2">Decision Rationale:</p>
              <p className="text-slate-300 leading-relaxed">{demoData.decision.justification}</p>
            </div>
          </div>

          {/* Risk Score Circle */}
          <div className={`bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 shadow-2xl flex items-center justify-center scroll-reveal delay-200 ${topSection.isVisible ? 'is-visible' : ''}`}>
            <RiskScoreCircular score={demoData.risk_score} size={280} strokeWidth={20} animated={true} />
          </div>
        </div>

        {/* Second Section: Financial Summary */}
        <div ref={financialSummary.ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 scroll-reveal delay-100 ${financialSummary.isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-white">Total Income</h3>
              <div className="p-3 bg-green-500/10 rounded-xl">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                </svg>
              </div>
            </div>
            <p className="text-4xl font-bold text-green-400">
              {formatCurrency(demoData.total_income)}
            </p>
          </div>

          <div className={`bg-gradient-to-br from-red-500/10 to-red-600/5 backdrop-blur-xl border border-red-500/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 scroll-reveal delay-200 ${financialSummary.isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-white">Total Expenses</h3>
              <div className="p-3 bg-red-500/10 rounded-xl">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                </svg>
              </div>
            </div>
            <p className="text-4xl font-bold text-red-400">
              {formatCurrency(demoData.total_expenses)}
            </p>
          </div>

          <div className={`bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 scroll-reveal delay-300 ${financialSummary.isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-white">Net Balance</h3>
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 0v6m0-6L9 13" />
                </svg>
              </div>
            </div>
            <p className="text-4xl font-bold text-blue-400">
              {formatCurrency(netBalance)}
            </p>
          </div>
        </div>

        {/* Third Section: Charts */}
        <div ref={charts.ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className={`bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl scroll-reveal delay-100 ${charts.isVisible ? 'is-visible' : ''}`}>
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
                income={demoData.total_income}
                expenses={demoData.total_expenses}
              />
            </div>
          </div>

          <div className={`bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl scroll-reveal delay-200 ${charts.isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Expense Distribution</h3>
            </div>
            <div className="h-64">
              <ExpensePieChart categories={demoData.major_categories} />
            </div>
          </div>
        </div>

        {/* Fourth Section: Compliance & Risk */}
        <div ref={compliance.ref} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Compliance Flags */}
          <div className={`bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl scroll-reveal delay-100 ${compliance.isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Compliance Status</h3>
            </div>
            <div className="space-y-4">
              {demoData.compliance_flags.map((flag, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-5 p-6 bg-slate-950/80 backdrop-blur-sm rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-200"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <svg className="w-6 h-6 text-green-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-slate-300 text-lg">{flag.issue}</span>
                  </div>
                  <span className="px-4 py-2 rounded-xl text-sm font-bold border bg-green-500/20 text-green-400 border-green-500/40 whitespace-nowrap">
                    {flag.severity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Factors */}
          <div className={`bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl scroll-reveal delay-200 ${compliance.isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <svg className="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Risk Factors</h3>
            </div>
            <div className="space-y-3">
              {demoData.risk_reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                  <div className="p-2 text-green-400 bg-slate-900/50 rounded-lg flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-300 text-lg leading-relaxed">{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Summary */}
        <div ref={aiSummary.ref} className={`bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl scroll-reveal ${aiSummary.isVisible ? 'is-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white">AI-Generated Summary</h3>
          </div>
          <p className="text-slate-300 leading-relaxed text-lg">{demoData.summary}</p>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <button
            onClick={() => router.push("/analyze")}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-2xl font-bold transition-all duration-200 shadow-lg hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105"
          >
            Analyze Your Own Document →
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
