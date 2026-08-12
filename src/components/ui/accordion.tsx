"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  type = "single",
  className,
  children,
}: {
  type?: "single" | "multiple";
  className?: string;
  children: React.ReactNode;
}) {
  const [openItems, setOpenItems] = React.useState<string[]>([]);

  const toggle = (value: string) => {
    if (type === "single") {
      setOpenItems((prev) => (prev.includes(value) ? [] : [value]));
    } else {
      setOpenItems((prev) =>
        prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
      );
    }
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className={cn("space-y-2", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

const AccordionContext = React.createContext<{
  openItems: string[];
  toggle: (value: string) => void;
} | null>(null);

export function AccordionItem({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-lg border border-border", className)} data-value={value}>
      {children}
    </div>
  );
}

export function AccordionTrigger({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(AccordionContext);
  if (!ctx) throw new Error("AccordionTrigger must be used within Accordion");

  const isOpen = ctx.openItems.includes(value);

  return (
    <button
      type="button"
      onClick={() => ctx.toggle(value)}
      className={cn(
        "flex w-full items-center justify-between p-4 text-left text-sm font-medium transition-colors hover:bg-muted/50",
        className
      )}
    >
      {children}
      <ChevronDown
        className={cn("h-4 w-4 shrink-0 transition-transform", isOpen && "rotate-180")}
      />
    </button>
  );
}

export function AccordionContent({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(AccordionContext);
  if (!ctx) throw new Error("AccordionContent must be used within Accordion");

  if (!ctx.openItems.includes(value)) return null;

  return (
    <div className={cn("border-t border-border px-4 py-3 text-sm text-muted-foreground", className)}>
      {children}
    </div>
  );
}
