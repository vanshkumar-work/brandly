import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { forwardRef } from "react";
import { cn } from "@/lib/cn";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  optionalLabel?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  required,
  optionalLabel,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-2 md:space-y-1.5", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="block text-base font-medium text-navy md:text-sm"
        >
          {label}
          {required && (
            <span className="ml-1 text-accent" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {optionalLabel && (
          <span className="text-xs text-slate-muted">Optional</span>
        )}
      </div>
      {children}
      {hint && !error && (
        <p className="text-sm text-slate-muted md:text-xs">{hint}</p>
      )}
      {error && (
        <p
          role="alert"
          className="text-sm font-medium text-error md:text-xs"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const baseInputClasses =
  "min-h-[52px] w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-base text-navy placeholder:text-slate-muted/70 transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10 disabled:cursor-not-allowed disabled:bg-surface-muted dark:border-[#22304A] dark:bg-[#0F172A] dark:text-[#F1EEE9] dark:placeholder:text-[#7C8AA3] dark:focus:border-[#E08A6B] dark:focus:ring-[#E08A6B]/25 md:min-h-0 md:px-3.5 md:py-2.5 md:text-sm";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, ...props }, ref) => (
    <input
      ref={ref}
      aria-invalid={hasError || undefined}
      className={cn(
        baseInputClasses,
        hasError &&
          "border-error focus:border-error focus:ring-error/15 dark:border-[#F08A8A] dark:focus:border-[#F08A8A] dark:focus:ring-[#F08A8A]/25",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, hasError, children, ...props }, ref) => (
    <select
      ref={ref}
      aria-invalid={hasError || undefined}
      className={cn(
        baseInputClasses,
        "cursor-pointer",
        hasError &&
          "border-error focus:border-error focus:ring-error/15 dark:border-[#F08A8A] dark:focus:border-[#F08A8A] dark:focus:ring-[#F08A8A]/25",
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = "Select";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }, ref) => (
    <textarea
      ref={ref}
      aria-invalid={hasError || undefined}
      className={cn(
        baseInputClasses,
        "min-h-[110px] resize-y",
        hasError &&
          "border-error focus:border-error focus:ring-error/15 dark:border-[#F08A8A] dark:focus:border-[#F08A8A] dark:focus:ring-[#F08A8A]/25",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

interface MultiSelectChipsProps {
  options: readonly string[];
  value: string[];
  onChange: (next: string[]) => void;
  hasError?: boolean;
}

export function MultiSelectChips({
  options,
  value,
  onChange,
  hasError,
}: MultiSelectChipsProps) {
  function toggle(option: string) {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
    } else {
      onChange([...value, option]);
    }
  }

  return (
    <div
      className={cn(
        "flex flex-wrap gap-2 rounded-xl p-1",
        hasError && "ring-1 ring-error/40 bg-error-soft/30 p-2"
      )}
      role="group"
    >
      {options.map((option) => {
        const selected = value.includes(option);
        return (
          <button
            key={option}
            type="button"
            onClick={() => toggle(option)}
            aria-pressed={selected}
            className={cn(
              "min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer md:min-h-0 md:px-3.5 md:py-1.5",
              selected
                ? "border-btn-primary bg-btn-primary text-btn-primary-text dark:border-[#E08A6B] dark:bg-[#E08A6B]/18 dark:text-[#F1EEE9]"
                : "border-border-strong bg-surface text-slate-text hover:border-navy/40 hover:bg-surface-warm dark:border-[#22304A] dark:bg-[#0F172A] dark:text-[#A8B3C7] dark:hover:border-[#34496E] dark:hover:bg-[#1A2438]"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
