"use client";

import React from "react";

export interface KanbanColumn<T> {
  id: string;
  title: string;
  color?: string;
  badge?: string | number;
  items: T[];
}

interface CRMKanbanViewProps<T> {
  columns: KanbanColumn<T>[];
  renderCard: (item: T, columnId: string) => React.ReactNode;
  emptyMessage?: string;
}

export function CRMKanbanView<T extends { id: string }>({
  columns,
  renderCard,
  emptyMessage = "No items in this stage",
}: CRMKanbanViewProps<T>) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto pb-4 items-start">
      {columns.map((col) => (
        <div
          key={col.id}
          className="flex flex-col rounded-2xl bg-neutral-100/70 border border-neutral-200/80 p-3.5 min-w-[260px] min-h-[480px]"
        >
          {/* Column Header */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-200/60">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: col.color || "#47216B" }}
              />
              <h4 className="text-xs font-bold text-neutral-800 tracking-tight">
                {col.title}
              </h4>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white text-neutral-600 border border-neutral-200 shadow-xs">
              {col.items.length}
            </span>
          </div>

          {/* Cards List */}
          <div className="space-y-3 flex-1 overflow-y-auto max-h-[680px] pr-1">
            {col.items.length === 0 ? (
              <div className="py-10 text-center text-neutral-400 text-xs border border-dashed border-neutral-200 rounded-xl bg-white/50">
                {emptyMessage}
              </div>
            ) : (
              col.items.map((item) => (
                <div key={item.id} className="transition-all duration-150">
                  {renderCard(item, col.id)}
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

