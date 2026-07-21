"use client";

import { motion } from "framer-motion";
import { MenuItem } from "./menuData";

interface MegaMenuItemProps {
  item: MenuItem;
  index: number;
  onEscape?: () => void;
}

export default function MegaMenuItem({ item, index, onEscape }: MegaMenuItemProps) {
  const Icon = item.icon;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && onEscape) {
      e.preventDefault();
      onEscape();
    }
  };

  return (
    <motion.a
      href={item.href}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, delay: index * 0.02 }}
      className="group flex items-start gap-2.5 px-4 py-3 rounded-lg hover:bg-emerald-50/70 focus:bg-emerald-50/70 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Icon Container */}
      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center transition-colors duration-200 mt-0.5">
        <Icon className="w-4 h-4 text-emerald-600" strokeWidth={2} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="text-[13.5px] font-semibold text-gray-900 group-hover:text-emerald-600 group-focus:text-emerald-600 transition-colors duration-200 leading-tight mb-0.5">
          {item.title}
        </div>
        <div className="text-[12px] text-gray-500 leading-snug">
          {item.description}
        </div>
      </div>
    </motion.a>
  );
}
