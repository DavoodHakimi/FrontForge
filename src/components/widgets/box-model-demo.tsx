"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BoxModelDemo() {
  const [margin, setMargin] = useState(16);
  const [padding, setPadding] = useState(16);
  const [border, setBorder] = useState(4);

  return (
    <Card className="my-6">
      <CardHeader>
        <CardTitle className="text-base">CSS Box Model</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-muted-foreground">
          Every element is a box: content → padding → border → margin. Adjust the sliders to see
          how spacing layers stack from the inside out.
        </p>
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex flex-1 flex-col gap-3">
            {[
              { label: "Margin", value: margin, set: setMargin, max: 48 },
              { label: "Padding", value: padding, set: setPadding, max: 48 },
              { label: "Border", value: border, set: setBorder, max: 12 },
            ].map(({ label, value, set, max }) => (
              <label key={label} className="flex items-center gap-3 text-sm">
                <span className="w-16">{label}</span>
                <input
                  type="range"
                  min={0}
                  max={max}
                  value={value}
                  onChange={(e) => set(Number(e.target.value))}
                  className="flex-1"
                />
                <span className="w-8 text-right font-mono text-xs">{value}px</span>
              </label>
            ))}
          </div>
          <div className="flex flex-1 items-center justify-center rounded-lg bg-muted/30 p-8">
            <div
              className="bg-orange-200/60 dark:bg-orange-900/30"
              style={{ padding: margin }}
            >
              <div
                className="border-orange-400 bg-orange-100/60 dark:bg-orange-800/30"
                style={{ borderWidth: border, borderStyle: "solid" }}
              >
                <div
                  className="bg-blue-200/60 dark:bg-blue-900/30"
                  style={{ padding }}
                >
                  <div className="flex h-16 w-24 items-center justify-center rounded bg-primary/20 text-xs font-medium">
                    Content
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-4 text-xs">
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-orange-200/60" /> Margin</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded border-2 border-orange-400" /> Border</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-blue-200/60" /> Padding</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-primary/20" /> Content</span>
        </div>
      </CardContent>
    </Card>
  );
}
