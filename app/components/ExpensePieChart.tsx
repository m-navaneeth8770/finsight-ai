"use client";

import { useEffect, useRef } from "react";
import { Chart as ChartJS, ArcElement, PieController, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, PieController, Tooltip, Legend);

interface ExpensePieChartProps {
  categories: Array<{ name: string; amount: number | string }>;
}

export default function ExpensePieChart({ categories }: ExpensePieChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Filter and prepare data
    const validCategories = categories.filter(
      (cat) => cat.amount !== "N/A" && cat.amount !== 0
    );

    if (validCategories.length === 0) return;

    const labels = validCategories.map((cat) => cat.name);
    const data = validCategories.map((cat) =>
      typeof cat.amount === "string" ? parseFloat(cat.amount) : cat.amount
    );

    // Color palette
    const colors = [
      "rgba(59, 130, 246, 0.8)",   // blue
      "rgba(168, 85, 247, 0.8)",   // purple
      "rgba(236, 72, 153, 0.8)",   // pink
      "rgba(251, 146, 60, 0.8)",   // orange
      "rgba(34, 197, 94, 0.8)",    // green
      "rgba(234, 179, 8, 0.8)",    // yellow
      "rgba(239, 68, 68, 0.8)",    // red
      "rgba(20, 184, 166, 0.8)",   // teal
    ];

    const borderColors = [
      "rgba(59, 130, 246, 1)",
      "rgba(168, 85, 247, 1)",
      "rgba(236, 72, 153, 1)",
      "rgba(251, 146, 60, 1)",
      "rgba(34, 197, 94, 1)",
      "rgba(234, 179, 8, 1)",
      "rgba(239, 68, 68, 1)",
      "rgba(20, 184, 166, 1)",
    ];

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Create new chart
    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    chartInstance.current = new ChartJS(ctx, {
      type: "pie",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: colors,
            borderColor: borderColors,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#cbd5e1",
              padding: 15,
              font: {
                size: 12,
              },
            },
          },
          tooltip: {
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            titleColor: "#fff",
            bodyColor: "#cbd5e1",
            borderColor: "rgba(148, 163, 184, 0.3)",
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            callbacks: {
              label: function (context) {
                const label = context.label || "";
                const value = context.parsed || 0;
                const total = context.dataset.data.reduce(
                  (a: number, b: number) => a + b,
                  0
                );
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: $${value.toLocaleString()} (${percentage}%)`;
              },
            },
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [categories]);

  const hasValidData = categories.some(
    (cat) => cat.amount !== "N/A" && cat.amount !== 0
  );

  if (!hasValidData) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500">
        No category data available
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}
