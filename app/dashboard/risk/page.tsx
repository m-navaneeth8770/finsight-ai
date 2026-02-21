"use client";

import DashboardLayout from "../../components/DashboardLayout";

export default function RiskAnalysisPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in-up">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-3">Risk Analysis</h1>
          <p className="text-slate-400 text-lg">
            Monitor and assess financial risk across all documents
          </p>
        </div>

        {/* Risk Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Low Risk</h3>
              <div className="p-3 bg-green-500/10 rounded-xl">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-5xl font-bold text-green-400 mb-2">18</p>
            <p className="text-slate-400">Documents</p>
          </div>

          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Medium Risk</h3>
              <div className="p-3 bg-yellow-500/10 rounded-xl">
                <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
            <p className="text-5xl font-bold text-yellow-400 mb-2">5</p>
            <p className="text-slate-400">Documents</p>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 backdrop-blur-xl border border-red-500/30 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">High Risk</h3>
              <div className="p-3 bg-red-500/10 rounded-xl">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-5xl font-bold text-red-400 mb-2">1</p>
            <p className="text-slate-400">Documents</p>
          </div>
        </div>

        {/* Risk Factors */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Common Risk Factors</h2>
          <div className="space-y-4">
            {[
              { factor: "Irregular transaction patterns", count: 3, severity: "high" },
              { factor: "Income volatility", count: 5, severity: "medium" },
              { factor: "High expense ratios", count: 2, severity: "medium" },
              { factor: "Missing documentation", count: 1, severity: "low" },
            ].map((risk, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-5 bg-slate-950/80 backdrop-blur-sm rounded-xl border border-slate-800"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      risk.severity === "high"
                        ? "bg-red-500/10 text-red-400"
                        : risk.severity === "medium"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-green-500/10 text-green-400"
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold">{risk.factor}</p>
                    <p className="text-slate-400 text-sm">
                      Found in {risk.count} document{risk.count > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-4 py-2 rounded-xl text-sm font-bold ${
                    risk.severity === "high"
                      ? "bg-red-500/20 text-red-400"
                      : risk.severity === "medium"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-green-500/20 text-green-400"
                  }`}
                >
                  {risk.severity.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
