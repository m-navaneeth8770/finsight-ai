"use client";

import Button from "./components/Button";
import Card from "./components/Card";
import RiskScoreCircular from "./components/RiskScoreCircular";
import { useRouter } from "next/navigation";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function Home() {
  const router = useRouter();
  const livePreview = useScrollReveal();
  const howItWorks = useScrollReveal();
  const featureCards = useScrollReveal();

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Clean gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"></div>
      
      <div className="relative">
        {/* Clean Navbar */}
        <nav className="border-b border-slate-800/50 backdrop-blur-xl bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">FinSight AI</span>
              </div>

              {/* Nav Links */}
              <div className="flex items-center gap-6">
                <button
                  onClick={() => router.push("/analyze")}
                  className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  Analyze
                </button>
                <button
                  onClick={() => router.push("/dashboard")}
                  className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  Demo
                </button>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full backdrop-blur-sm">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-400 text-sm font-medium">Powered by Gemini 2.5 Flash</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-blue-400">
                AI-Powered
              </span>
              <br />
              <span className="text-white">Financial Intelligence</span>
            </h1>

            {/* Subtext */}
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Transform financial documents into structured insights, risk scoring, and underwriting decisions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="primary" onClick={() => router.push("/analyze")}>
                <span className="flex items-center gap-2">
                  Analyze Your Document
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Button>
              <Button variant="outline" onClick={() => router.push("/dashboard")}>
                <span className="flex items-center gap-2">
                  View Interactive Demo
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              </Button>
            </div>

            {/* Live Product Preview */}
            <div ref={livePreview.ref} className={`pt-16 scroll-reveal ${livePreview.isVisible ? 'is-visible' : ''}`}>
              <div className="relative max-w-4xl mx-auto">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-blue-500/10 rounded-3xl blur-3xl opacity-50"></div>
                
                {/* Main preview card */}
                <div className="relative bg-slate-900/60 backdrop-blur-2xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 animate-float">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left: Risk Score */}
                    <div className="flex items-center justify-center">
                      <RiskScoreCircular score={72} size={240} strokeWidth={18} animated={true} />
                    </div>

                    {/* Right: Decision & Details */}
                    <div className="space-y-6">
                      {/* Decision Badge */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-slate-400 text-sm font-medium">Underwriting Decision</span>
                          <span className="px-4 py-1.5 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold border border-yellow-500/30">
                            REVIEW
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400 text-sm">Confidence</span>
                          <span className="text-3xl font-bold text-yellow-400">84%</span>
                        </div>
                        <div className="w-full bg-slate-800/50 rounded-full h-2 overflow-hidden mt-2">
                          <div className="bg-gradient-to-r from-yellow-500 to-orange-400 h-full rounded-full transition-all duration-1000" style={{ width: '84%' }}></div>
                        </div>
                      </div>

                      {/* Mini Bar Chart */}
                      <div>
                        <div className="text-slate-400 text-xs mb-3 font-medium">Financial Overview</div>
                        <div className="flex items-end gap-2 h-24">
                          <div className="flex-1 bg-gradient-to-t from-green-500/60 to-green-500/30 rounded-t transition-all duration-700 hover:from-green-500/80" style={{ height: '65%' }}>
                            <div className="text-center text-xs text-white font-semibold mt-2">Income</div>
                          </div>
                          <div className="flex-1 bg-gradient-to-t from-red-500/60 to-red-500/30 rounded-t transition-all duration-700 hover:from-red-500/80" style={{ height: '45%' }}>
                            <div className="text-center text-xs text-white font-semibold mt-2">Expenses</div>
                          </div>
                          <div className="flex-1 bg-gradient-to-t from-blue-500/60 to-blue-500/30 rounded-t transition-all duration-700 hover:from-blue-500/80" style={{ height: '55%' }}>
                            <div className="text-center text-xs text-white font-semibold mt-2">Savings</div>
                          </div>
                        </div>
                      </div>

                      {/* Compliance Flags */}
                      <div>
                        <div className="text-slate-400 text-xs mb-3 font-medium">Compliance Alerts</div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                            <svg className="w-5 h-5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            <span className="text-red-300 text-sm flex-1">Irregular transaction pattern</span>
                            <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-bold">HIGH</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                            <svg className="w-5 h-5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            <span className="text-red-300 text-sm flex-1">Income verification pending</span>
                            <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-bold">HIGH</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Badge */}
                  <div className="absolute -top-4 -right-4 bg-blue-600 rounded-2xl px-4 py-2 shadow-lg border border-blue-500/50">
                    <div className="text-white text-sm font-semibold">Live Preview</div>
                  </div>
                </div>
              </div>
            </div>

            {/* How It Works Section */}
            <div ref={howItWorks.ref} className={`pt-20 scroll-reveal ${howItWorks.isVisible ? 'is-visible' : ''}`}>
              <h2 className="text-3xl font-bold text-white mb-12">How FinSight Works</h2>
              
              <div className="relative max-w-5xl mx-auto">
                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
                  {/* Step 1 */}
                  <div className={`relative scroll-reveal delay-100 ${howItWorks.isVisible ? 'is-visible' : ''}`}>
                    {/* Connector Line to Step 2 - Only visible on desktop */}
                    <div className="hidden md:block absolute -top-5 left-[calc(50%+1.5rem)] w-[calc(100%+3rem-1.5rem)] h-0.5 bg-gradient-to-r from-blue-500/50 to-blue-500/50 z-0"></div>
                    
                    <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20">
                      {/* Step Number Badge */}
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 z-10">
                        <span className="text-white font-bold text-xl">1</span>
                      </div>

                      {/* Icon */}
                      <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto mt-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-white mb-4 text-center">Upload Document</h3>
                      <p className="text-slate-300 text-center leading-relaxed">
                        Upload financial documents in PDF or text format
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className={`relative scroll-reveal delay-200 ${howItWorks.isVisible ? 'is-visible' : ''}`}>
                    {/* Connector Line to Step 3 - Only visible on desktop */}
                    <div className="hidden md:block absolute -top-5 left-[calc(50%+1.5rem)] w-[calc(100%+3rem-1.5rem)] h-0.5 bg-gradient-to-r from-blue-500/50 to-blue-500/50 z-0"></div>
                    
                    <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20">
                      {/* Step Number Badge */}
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 z-10">
                        <span className="text-white font-bold text-xl">2</span>
                      </div>

                      {/* Icon */}
                      <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto mt-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-white mb-4 text-center">AI Extraction</h3>
                      <p className="text-slate-300 text-center leading-relaxed">
                        AI extracts structured financial data and insights
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className={`relative scroll-reveal delay-300 ${howItWorks.isVisible ? 'is-visible' : ''}`}>
                    <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-2 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20">
                      {/* Step Number Badge */}
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 z-10">
                        <span className="text-white font-bold text-xl">3</span>
                      </div>

                      {/* Icon */}
                      <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto mt-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-white mb-4 text-center">Decision & Score</h3>
                      <p className="text-slate-300 text-center leading-relaxed">
                        Get underwriting decision with risk score and compliance
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div ref={featureCards.ref} className="max-w-6xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`scroll-reveal delay-100 ${featureCards.isVisible ? 'is-visible' : ''}`}>
              <Card
                title="Smart Analytics"
                description="Leverage AI to analyze financial trends and patterns in real-time with precision"
              />
            </div>
            <div className={`scroll-reveal delay-200 ${featureCards.isVisible ? 'is-visible' : ''}`}>
              <Card
                title="Risk Assessment"
                description="Automated risk scoring and compliance checking for faster underwriting decisions"
              />
            </div>
            <div className={`scroll-reveal delay-300 ${featureCards.isVisible ? 'is-visible' : ''}`}>
              <Card
                title="Instant Reports"
                description="Generate comprehensive financial reports with structured data extraction"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-800/50 backdrop-blur-xl bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="text-center space-y-2">
              <p className="text-slate-400 text-sm">
                Built with Gemini 2.5 Flash | Financial AI Workflow Demo
              </p>
              <p className="text-slate-500 text-xs">
                Developed by M Navaneet | <a href="mailto:imnavaneeth8770@gmail.com" className="hover:text-blue-400 transition-colors">imnavaneeth8770@gmail.com</a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
