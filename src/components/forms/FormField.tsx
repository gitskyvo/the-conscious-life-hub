import React from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export const FormField = ({
  id,
  label,
  required = false,
  error,
  hint,
  children,
}: FormFieldProps) => (
  <div className="space-y-1.5">
    <Label
      htmlFor={id}
      className="text-sm font-semibold text-deep flex items-center gap-1"
    >
      <span>{label}</span>
      {required && <span className="text-red-600">*</span>}
    </Label>
    {children}
    {hint && !error && (
      <p className="text-xs text-deep/60 font-sans">{hint}</p>
    )}
    {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
  </div>
);

export const inputBaseClasses =
  "w-full rounded-xl border border-forest/20 bg-[#FAFBF8] px-3.5 py-2.5 text-sm text-deep placeholder:text-deep/45 focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/15 transition-colors";

interface SelectInputProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly string[];
  placeholder?: string;
}

export const SelectInput = ({
  options,
  placeholder = "Select an option",
  className,
  ...props
}: SelectInputProps) => (
  <select
    className={cn(inputBaseClasses, "cursor-pointer", className)}
    {...props}
  >
    <option value="">{placeholder}</option>
    {options.map((opt) => (
      <option key={opt} value={opt}>
        {opt}
      </option>
    ))}
  </select>
);
