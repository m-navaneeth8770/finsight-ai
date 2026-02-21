"use client";

import { useEffect, useState } from "react";

interface RiskScoreCircularProps {
  score: number; // 0-100
  size?: number; // diameter in pixels
  strokeWidth?: number;
  animated?: boolean;
}

export default function RiskScoreCircular({
  score,
  size = 280,
  strokeWidth = 20,
  animated = true,
}: RiskScoreCircularProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Calculate circle properties
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  // Determine color based on score
  const getRiskColor = (value: number) => {
    if (value <= 40) {
      return {
        stroke: "#10b981", // green-500
        glow: "rgba(16, 185, 129, 0.3)",
        bg: "from-green-500/20 to-green-600/10",
        text: "text-green-400",
        label: "Low Risk",
        gradient: ["#10b981", "#059669"], // green-500 to green-600
      };
    } else if (value <= 70) {
      return {
        stroke: "#f59e0b", // yellow-500
        glow: "rgba(245, 158, 11, 0.3)",
        bg: "from-yellow-500/20 to-yellow-600/10",
        text: "text-yellow-400",
        label: "Medium Risk",
        gradient: ["#f59e0b", "#d97706"], // yellow-500 to yellow-600
      };
    } else {
      return {
        stroke: "#ef4444", // red-500
        glow: "rgba(239, 68, 68, 0.3)",
        bg: "from-red-500/20 to-red-600/10",
        text: "text-red-400",
        label: "High Risk",
        gradient: ["#ef4444", "#dc2626"], // red-500 to red-600
      };
    }
  };

  const colors = getRiskColor(displayScore);

  // Animate score on mount
  useEffect(() => {
    if (!animated) {
      setDisplayScore(score);
      return;
    }

    setIsAnimating(true);
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        setIsAnimating(false);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score, animated]);

  // Calculate stroke dash offset for progress
  const progress = (displayScore / 100) * circumference;
  const dashOffset = circumference - progress;

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer glow effect */}
      <div
        className="absolute inset-0 rounded-full blur-2xl opacity-50 animate-pulse"
        style={{
          background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
        }}
      />

      {/* SVG Circle */}
      <svg
        width={size}
        height={size}
        className="transform -rotate-90 relative z-10"
      >
        {/* Define gradient */}
        <defs>
          <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.gradient[0]} />
            <stop offset="100%" stopColor={colors.gradient[1]} />
          </linearGradient>
          
          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(51, 65, 85, 0.3)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Progress circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="url(#riskGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          filter="url(#glow)"
          style={{
            transition: animated ? "stroke-dashoffset 0.5s ease-out" : "none",
          }}
        />

        {/* Inner shadow circle */}
        <circle
          cx={center}
          cy={center}
          r={radius - strokeWidth / 2}
          fill="none"
          stroke="rgba(0, 0, 0, 0.2)"
          strokeWidth="1"
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Score */}
        <div className="relative flex items-baseline justify-center mb-2">
          <div
            className={`text-7xl font-bold ${colors.text} transition-colors duration-500`}
            style={{
              textShadow: `0 0 30px ${colors.glow}`,
            }}
          >
            {displayScore}
          </div>
          <div className="text-2xl font-bold text-slate-500 ml-1">
            /100
          </div>
        </div>

        {/* Risk Label */}
        <div className="mt-2 space-y-1 text-center">
          <div className={`text-sm font-bold ${colors.text} tracking-wider uppercase`}>
            {colors.label}
          </div>
          <div className="text-xs text-slate-500 font-medium tracking-wide">
            Underwriting Risk Index
          </div>
        </div>

        {/* Animated pulse ring */}
        {isAnimating && (
          <div
            className="absolute inset-0 rounded-full border-2 animate-ping opacity-20"
            style={{ borderColor: colors.stroke }}
          />
        )}
      </div>

      {/* Tick marks */}
      <svg
        width={size}
        height={size}
        className="absolute inset-0 transform -rotate-90 pointer-events-none"
      >
        {[0, 25, 50, 75, 100].map((tick) => {
          const angle = (tick / 100) * 360;
          const radians = (angle * Math.PI) / 180;
          const x1 = center + (radius - strokeWidth / 2 - 5) * Math.cos(radians);
          const y1 = center + (radius - strokeWidth / 2 - 5) * Math.sin(radians);
          const x2 = center + (radius - strokeWidth / 2 + 5) * Math.cos(radians);
          const y2 = center + (radius - strokeWidth / 2 + 5) * Math.sin(radians);

          return (
            <line
              key={tick}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(148, 163, 184, 0.3)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </div>
  );
}
