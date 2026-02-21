"use client";

import DashboardLayout from "../../components/DashboardLayout";

export default function CompliancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in-up">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-3">Compliance</h1>
          <p className="text-slate-400 text-lg">
            Track compliance status and regulatory requirements
          </p>
        </div>

        {/* Compliance Status */}
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Overall Compliance</h2>
              <p className="text-slate-400">All systems operational</p>
            </div>
            <div className="text-right">
              <p className="text-6xl font-bold text-green-400">94%</p>
              <p className="text-green-400 font-semibold mt-2">Compliant</p>
            </div>
          </div>
        </div>

        {/* Compliance Issues */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Active Issues</h2>
          <div className="space-y-4">
            {[
              {
                issue: "Missing expense documentation",
                severity: "Medium",
                document: "Q3_Report.pdf",
                date: "Dec 10, 2024",
              },
              {
                issue: "Unusual transaction pattern detected",
                severity: "High",
                document: "Bank_Statement.pdf",
                date: "Dec 8, 2024",
              },
              {
                issue: "Income verification pending",
                severity: "Low",
                document: "Tax_Form_2024.pdf",
                date: "Dec 5, 2024",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start justify-between p-6 bg-slate-950/80 backdrop-blur-sm rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-200"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        item.severity === "High"
                          ? "bg-red-500/20 text-red-400"
                          : item.severity === "Medium"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-green-500/20 text-green-400"
                      }`}
                    >
                      {item.severity}
                    </span>
                    <span className="text-slate-500 text-sm">{item.date}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">{item.issue}</h3>
                  <p className="text-slate-400 text-sm">{item.document}</p>
                </div>
                <button className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/40 rounded-xl text-blue-300 font-semibold transition-all duration-200">
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Checklist */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Compliance Checklist</h2>
          <div className="space-y-3">
            {[
              { item: "KYC Documentation", status: true },
              { item: "AML Screening", status: true },
              { item: "Income Verification", status: true },
              { item: "Risk Assessment", status: true },
              { item: "Regulatory Reporting", status: false },
              { item: "Audit Trail", status: true },
            ].map((check, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-slate-950/80 backdrop-blur-sm rounded-xl border border-slate-800"
              >
                <span className="text-white font-semibold">{check.item}</span>
                {check.status ? (
                  <div className="flex items-center gap-2 text-green-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">Complete</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-yellow-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">Pending</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
