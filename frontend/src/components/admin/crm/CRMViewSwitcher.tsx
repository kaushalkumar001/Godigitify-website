"use client";

import React from "react";
import { Table, Columns3, LayoutGrid, BarChart3 } from "lucide-react";

export type CRMViewMode = "table" | "kanban" | "grid" | "chart";

interface CRMViewSwitcherProps {
  currentView: CRMViewMode;
  onViewChange: (view: CRMViewMode) => void;
  availableViews?: CRMViewMode[];
}

export function CRMViewSwitcher({
  currentView,
  onViewChange,
  availableViews = ["table", "kanban", "grid", "chart"],
}: CRMViewSwitcherProps) {
  const views: { id: CRMViewMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "table", label: "Table", icon: Table },
    { id: "kanban", label: "Kanban", icon: Columns3 },
    { id: "grid", label: "Cards", icon: LayoutGrid },
    { id: "chart", label: "Metrics", icon: BarChart3 },
  ];

  return (
    <div className="inline-flex items-center p-1 rounded-xl bg-neutral-100 border border-neutral-200/80 shadow-xs">
      {views
        .filter((v) => availableViews.includes(v.id))
        .map((v) => {
          const Icon = v.icon;
          const isActive = currentView === v.id;
          return (
            <button
              key={v.id}
              onClick={() => onViewChange(v.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-white text-[#47216B] shadow-xs font-bold"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{v.label}</span>
            </button>
          );
        })}
    </div>
  );
}

