"use client";

interface LoadingSkeletonProps {
  variant?: "card" | "text" | "circle" | "stat" | "chart";
  count?: number;
}

export default function LoadingSkeleton({ variant = "card", count = 1 }: LoadingSkeletonProps) {
  const renderSkeleton = () => {
    switch (variant) {
      case "card":
        return (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl animate-pulse-skeleton">
            <div className="flex items-start justify-between mb-6">
              <div className="w-16 h-16 bg-slate-800/80 rounded-xl animate-shimmer" />
              <div className="w-20 h-8 bg-slate-800/80 rounded-lg animate-shimmer" />
            </div>
            <div className="space-y-3">
              <div className="w-32 h-4 bg-slate-800/80 rounded animate-shimmer" />
              <div className="w-24 h-8 bg-slate-800/80 rounded animate-shimmer" />
            </div>
          </div>
        );

      case "stat":
        return (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl animate-pulse-skeleton">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-slate-800/80 rounded-xl animate-shimmer" />
              <div className="w-16 h-6 bg-slate-800/80 rounded-lg animate-shimmer" />
            </div>
            <div className="space-y-2">
              <div className="w-24 h-3 bg-slate-800/80 rounded animate-shimmer" />
              <div className="w-20 h-10 bg-slate-800/80 rounded animate-shimmer" />
            </div>
          </div>
        );

      case "text":
        return (
          <div className="space-y-3 animate-pulse-skeleton">
            <div className="w-full h-4 bg-slate-800/80 rounded animate-shimmer" />
            <div className="w-5/6 h-4 bg-slate-800/80 rounded animate-shimmer" />
            <div className="w-4/6 h-4 bg-slate-800/80 rounded animate-shimmer" />
          </div>
        );

      case "circle":
        return (
          <div className="flex items-center justify-center animate-pulse-skeleton">
            <div className="w-64 h-64 bg-slate-800/80 rounded-full animate-shimmer" />
          </div>
        );

      case "chart":
        return (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl animate-pulse-skeleton">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-slate-800/80 rounded-xl animate-shimmer" />
              <div className="w-40 h-6 bg-slate-800/80 rounded animate-shimmer" />
            </div>
            <div className="h-64 bg-slate-800/80 rounded-xl animate-shimmer" />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>{renderSkeleton()}</div>
      ))}
    </>
  );
}
