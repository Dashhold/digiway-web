"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface PartnershipDetail {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  icon: any;
  href: string;
}

interface PartnershipCard {
  icon: any;
  title: string;
  description: string;
  href: string;
  detail: PartnershipDetail;
}

interface PartnershipsDropdownProps {
  items: PartnershipCard[];
  isOpen: boolean;
  onEscape?: () => void;
}

export default function PartnershipsDropdown({ items, isOpen, onEscape }: PartnershipsDropdownProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!isOpen) return null;

  const activeItem = items[activeIndex];
  const ActiveIcon = activeItem.detail.icon;

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Escape' && onEscape) {
      e.preventDefault();
      onEscape();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((index + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((index - 1 + items.length) % items.length);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ 
        duration: isOpen ? 0.2 : 0.15, 
        ease: "easeOut" 
      }}
      className="absolute top-full left-0 mt-1 bg-white border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl overflow-hidden z-50"
      style={{ width: "680px" }}
    >
      <div className="flex">
        {/* Left Side - Partner Cards */}
        <div className="w-[280px] border-r border-gray-100 px-4 py-4">
          <div className="space-y-0.5">
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, delay: index * 0.02 }}
                  className={`group flex items-start gap-2.5 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    activeIndex === index
                      ? "bg-emerald-50/70"
                      : "hover:bg-gray-50"
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={activeIndex === index}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-colors duration-200 mt-0.5 ${
                      activeIndex === index
                        ? "bg-emerald-100"
                        : "bg-gray-100 group-hover:bg-emerald-50"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        activeIndex === index
                          ? "text-emerald-600"
                          : "text-gray-500 group-hover:text-emerald-600"
                      }`}
                      strokeWidth={2}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-[13.5px] font-semibold leading-tight mb-0.5 transition-colors duration-200 ${
                        activeIndex === index
                          ? "text-emerald-600"
                          : "text-gray-900 group-hover:text-emerald-600"
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="text-[12px] text-gray-500 leading-snug">
                      {item.description}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Side - Detail Panel */}
        <div className="flex-1 px-6 py-6 flex flex-col justify-between bg-gradient-to-br from-emerald-50/30 via-white to-blue-50/20">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="space-y-4"
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ActiveIcon className="w-7 h-7 text-white" strokeWidth={2} />
            </div>

            {/* Title */}
            <div>
              <h3 className="text-[20px] font-bold text-gray-900 mb-1.5 leading-tight">
                {activeItem.detail.title}
              </h3>
              <p className="text-[14px] text-gray-600 leading-relaxed">
                {activeItem.detail.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="text-[13px] text-gray-500 leading-relaxed">
              {activeItem.detail.description}
            </p>
          </motion.div>

          {/* Learn More Button */}
          <motion.a
            key={`btn-${activeIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            href={activeItem.detail.href}
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-emerald-600/20 w-fit focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && onEscape) {
                e.preventDefault();
                onEscape();
              }
            }}
          >
            <span className="text-[13px] font-semibold">{activeItem.detail.buttonText}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
