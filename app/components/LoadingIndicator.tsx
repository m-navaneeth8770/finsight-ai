"use client";

export default function LoadingIndicator() {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-6 animate-fade-in-up">
      {/* Animated logo/icon */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-2xl animate-pulse-glow" />
        <div className="relative w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/30 animate-float">
          <svg className="w-10 h-10 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>

      {/* Loading text */}
      <div className="text-center space-y-2">
        <p className="text-white text-xl font-semibold">Processing document...</p>
        <p className="text-slate-400">AI is analyzing your financial data</p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2">
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-typing-dot" style={{ animationDelay: "0ms" }} />
        <div className="w-3 h-3 bg-purple-500 rounded-full animate-typing-dot" style={{ animationDelay: "200ms" }} />
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-typing-dot" style={{ animationDelay: "400ms" }} />
      </div>
    </div>
  );
}
