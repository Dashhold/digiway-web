"use client";

import { ArrowRight } from "lucide-react";
import { MenuColumn } from "./menuData";
import MegaMenuItem from "./MegaMenuItem";

interface MegaMenuColumnProps {
  column: MenuColumn;
  onEscape?: () => void;
}

export default function MegaMenuColumn({ column, onEscape }: MegaMenuColumnProps) {
  return (
    <div className="flex flex-col">
      {/* Column Title */}
      <div className="text-[13px] font-semibold text-gray-900 mb-3.5">
        {column.title}
      </div>

      {/* Menu Items */}
      <div className="space-y-0.5 mb-4">
        {column.items.map((item, index) => (
          <MegaMenuItem key={item.title} item={item} index={index} onEscape={onEscape} />
        ))}
      </div>

      {/* Bottom CTA */}
      <a
        href={column.ctaHref}
        className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-600 hover:text-emerald-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && onEscape) {
            e.preventDefault();
            onEscape();
          }
        }}
      >
        {column.ctaText}
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}
