"use client";

import * as React from "react";
import { cn } from "@/utils/cn";
import { ChevronDown } from "lucide-react";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">
            {label}
          </label>
        )}
        <div className="relative group">
          <select
            className={cn(
              "flex h-14 w-full rounded-2xl border-2 border-gray-100 bg-gray-50 px-4 py-2 text-sm text-gray-900 transition-all duration-300 appearance-none focus:outline-none focus:border-primary focus:bg-white disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-red-500",
              className
            )}
            ref={ref}
            {...props}
          >
            <option value="" disabled selected>
              {props.placeholder || "Select an option..."}
            </option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
        {error && (
          <p className="text-xs font-bold text-red-500 ml-1">{error}</p>
        )}
      </div>
    );
  }
);
Select.displayName = "Select";

export { Select };
