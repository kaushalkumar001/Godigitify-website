"use client";

import React from "react";

interface FunnelStep {
  label: string;
  count: number;
  color?: string;
}

interface CRMChartViewProps {
  title: string;
  subtitle?: string;
  funnelSteps?: FunnelStep[];
  donutItems?: { label: string; value: number; color: string }[];
  barItems?: { label: string; value: number; formattedValue?: string; color?: string }[];
}

export function CRMChartView({
  title,
  subtitle,
  funnelSteps,
  donutItems,
  barItems,
}: CRMChartViewProps) {
  const maxBarVal = Math.max(...(barItems?.map((b) => b.value) || [1]), 1);

  return (
    <div className="p-6 rounded-2xl bg-white border border-neutral-200/80 shadow-xs space-y-6">
      <div>
        <h3 className="text-sm font-bold text-neutral-900">{title}</h3>
        {subtitle && <p className="text-xs text-neutral-500 mt-0.5">{subtitle}</p>}
      </div>

      {/* Funnel Flow Visualization */}
      {funnelSteps && funnelSteps.length > 0 && (
        <div className="space-y-3">
          {funnelSteps.map((step, idx) => {
            const firstCount = funnelSteps[0].count || 1;
            const pct = Math.round((step.count / firstCount) * 100);
            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-neutral-700">{step.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-900 font-bold">{step.count}</span>
                    <span className="text-[11px] text-neutral-400 font-mono">({pct}%)</span>
                  </div>
                </div>
                <div className="w-full h-3 rounded-full bg-neutral-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(pct, 4)}%`,
                      backgroundColor: step.color || "#47216B",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bar Chart Visualization */}
      {barItems && barItems.length > 0 && (
        <div className="space-y-3 pt-2">
          {barItems.map((item, idx) => {
            const pct = Math.round((item.value / maxBarVal) * 100);
            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-700 font-medium">{item.label}</span>
                  <span className="font-bold text-neutral-900">
                    {item.formattedValue || item.value}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-neutral-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(pct, 3)}%`,
                      backgroundColor: item.color || "#47216B",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Donut / Breakdown Visualization */}
      {donutItems && donutItems.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
          {donutItems.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/60 flex items-center gap-3"
            >
              <div
                className="w-3.5 h-3.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <div className="min-w-0">
                <div className="text-[11px] text-neutral-500 truncate">{item.label}</div>
                <div className="text-sm font-bold text-neutral-900">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

