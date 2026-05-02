"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/utils/cn";
import { Button } from "@/components/ui/Button";
import { Calendar } from "@/components/ui/Calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";

export interface DatePickerProps {
  date?: Date;
  setDate: (date?: Date) => void;
  label?: string;
  placeholder?: string;
  className?: string;
}

export function DatePicker({ date, setDate, label, placeholder, className }: DatePickerProps) {
  return (
    <div className={cn("grid w-full items-center gap-2", className)}>
      {label && (
        <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">
          {label}
        </label>
      )}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn(
              "w-full justify-start text-left font-normal h-14 rounded-2xl border-2 border-gray-100 bg-gray-50 px-4 hover:bg-white hover:border-primary transition-all",
              !date && "text-gray-400",
              date && "text-gray-900 border-primary bg-white"
            )}
          >
            <CalendarIcon className="mr-2 h-5 w-5 text-primary" />
            {date ? format(date, "PPP") : <span>{placeholder || "Pick a date"}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
