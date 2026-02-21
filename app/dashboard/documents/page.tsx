"use client";

import DashboardLayout from "../../components/DashboardLayout";
import { useRouter } from "next/navigation";

export default function DocumentsPage() {
  const router = useRouter();

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in-up">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-3">Documents</h1>
            <p className="text-slate-400 text-lg">
              Manage and analyze your financial documents
            </p>
          </div>
          <button
            onClick={() => router.push("/analyze")}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-bold transition-all duration-200 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload New
          </button>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Q4_Financial_Report.pdf",
              size: "2.4 MB",
              date: "Dec 15, 2024",
              status: "Analyzed",
              risk: "Low",
            },
            {
              name: "Bank_Statement_Dec.pdf",
              size: "1.8 MB",
              date: "Dec 10, 2024",
              status: "Analyzed",
              risk: "Medium",
            },
            {
              name: "Tax_Documents_2024.pdf",
              size: "3.2 MB",
              date: "Dec 5, 2024",
              status: "Analyzed",
              risk: "Low",
            },
          ].map((doc, index) => (
            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl hover:shadow-3xl hover:border-slate-700 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    doc.risk === "Low"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {doc.risk} Risk
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2 truncate">
                {doc.name}
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Size</span>
                  <span className="text-slate-300">{doc.size}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Date</span>
                  <span className="text-slate-300">{doc.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Status</span>
                  <span className="text-green-400 font-semibold">{doc.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
