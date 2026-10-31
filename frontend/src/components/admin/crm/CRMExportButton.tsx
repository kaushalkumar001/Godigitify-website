"use client";

import React from "react";
import { Download } from "lucide-react";

interface CRMExportButtonProps {
  filename: string;
  data: Record<string, any>[];
  label?: string;
  className?: string;
}

export function CRMExportButton({
  filename,
  data,
  label = "Export CSV",
  className = "",
}: CRMExportButtonProps) {
  const handleExport = () => {
    if (!data || data.length === 0) return;

    // Collect all headers
    const headers = Array.from(
      new Set(
        data.flatMap((row) =>
          Object.keys(row).filter(
            (k) => typeof row[k] !== "object" || row[k] === null
          )
        )
      )
    );

    const csvRows = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map((header) => {
            const val = row[header] ?? "";
            const escaped = String(val).replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(",")
      ),
    ];

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${filename}_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExport}
      disabled={!data || data.length === 0}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      title="Export data to CSV"
    >
      <Download className="w-3.5 h-3.5 text-neutral-500" />
      <span>{label}</span>
    </button>
  );
}

