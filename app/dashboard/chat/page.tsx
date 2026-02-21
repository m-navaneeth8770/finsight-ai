"use client";

import DashboardLayout from "../../components/DashboardLayout";
import ChatInterface from "../../components/ChatInterface";

export default function ChatPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in-up">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-3">AI Chat Assistant</h1>
          <p className="text-slate-400 text-lg">
            Ask questions about your financial documents and get instant insights
          </p>
        </div>

        {/* Chat Interface */}
        <div className="max-w-5xl mx-auto">
          <ChatInterface
            documentText="[General financial assistant - no specific document loaded]"
            fileName="General Assistant"
          />
        </div>

        {/* Quick Prompts */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4">Quick Prompts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Summarize my recent financial activity",
                "What are my highest risk documents?",
                "Show compliance issues that need attention",
                "Analyze spending patterns this quarter",
              ].map((prompt, index) => (
                <button
                  key={index}
                  className="p-4 bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-xl text-left hover:border-slate-700 transition-all duration-200 hover:scale-[1.02] group"
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-purple-400 group-hover:text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-slate-300 group-hover:text-white font-medium">
                      {prompt}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
