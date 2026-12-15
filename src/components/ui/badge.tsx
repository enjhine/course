import type { HTMLAttributes } from "react";

export function Badge({
  className = "",
  variant = "default",
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: string }) {
  const styles =
    variant === "outline"
      ? "border border-input text-foreground"
      : "border-transparent bg-primary text-primary-foreground";
  return (
    <div
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${styles} ${className}`}
      {...props}
    />
  );
}
