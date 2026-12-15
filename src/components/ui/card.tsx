import type { HTMLAttributes } from "react";

function part(className: string) {
  return function CardPart({ className: extra = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={`${className} ${extra}`} {...props} />;
  };
}

export const Card = part("rounded-xl border bg-card text-card-foreground shadow-sm");
export const CardHeader = part("flex flex-col space-y-1.5 p-6");
export const CardTitle = part("text-2xl font-semibold leading-none tracking-tight");
export const CardDescription = part("text-sm text-muted-foreground");
export const CardContent = part("p-6 pt-0");
