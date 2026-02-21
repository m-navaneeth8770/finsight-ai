"use client";

import { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  BarController,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  BarController,
  Title,
  Tooltip,
  Legend
);

interface IncomeExpenseBarChartProps {
  income: number | string;
  expenses: number | string;
}

export default function IncomeExpenseBarChart({
  income,
  expenses,
}: IncomeExpenseBarChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<ChartJS | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const incomeValue =
      typeof income === "string" && income !== "N/A" ? parseFloat(income) : typeof income === "number" ? income : 0;
    const expensesValue =
      typeof expenses === "string" && expenses !== "N/A"
        ? parseFloat(expenses)
        : typeof expenses === "number"
        ? expenses
        : 0;

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Create new chart
    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    chartInstance.current = new ChartJS(ctx, {
      type: "bar",
      data: {
        labels: ["Income", "Expenses"],
        datasets: [
          {
            label: "Amount ($)",
            data: [incomeValue, expensesValue],
            backgroundColor: [
              "rgba(34, 197, 94, 0.8)",  // green for income
              "rgba(239, 68, 68, 0.8)",  // red for expenses
            ],
            borderColor: [
              "rgba(34, 197, 94, 1)",
              "rgba(239, 68, 68, 1)",
            ],
            borderWidth: 2,
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            titleColor: "#fff",
            bodyColor: "#cbd5e1",
            borderColor: "rgba(148, 163, 184, 0.3)",
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: function (context) {
                const value = context.parsed.y || 0;
                return `Amount: $${value.toLocaleString()}`;
              },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              color: "#94a3b8",
              callback: function (value) {
                return "$" + value.toLocaleString();
              },
            },
            grid: {
              color: "rgba(148, 163, 184, 0.1)",
            },
          },
          x: {
            ticks: {
              color: "#cbd5e1",
              font: {
                size: 14,
                weight: "bold",
              },
            },
            grid: {
              display: false,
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
  }, [income, expenses]);

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}
