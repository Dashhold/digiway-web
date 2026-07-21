"use client";

import { motion } from "framer-motion";
import { megaMenuData } from "./menuData";
import MegaMenuColumn from "./MegaMenuColumn";

interface MegaMenuProps {
  isOpen: boolean;
  onEscape?: () => void;
}

export default function MegaMenu({ isOpen, onEscape }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ 
        duration: isOpen ? 0.2 : 0.15, 
        ease: "easeOut" 
      }}
    >
      {/* Compact container - centered */}
      <div className="bg-white border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl overflow-hidden">
        {/* Content Container - two columns side by side */}
        <div className="flex w-[640px]">
          {megaMenuData.map((column, idx) => (
            <div
              key={column.title}
              className={`px-6 py-6 flex-1 ${idx > 0 ? "border-l border-gray-100" : ""}`}
            >
              <MegaMenuColumn column={column} onEscape={onEscape} />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
