"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function FlexboxPlayground() {
  const [direction, setDirection] = useState("row");
  const [justify, setJustify] = useState("flex-start");
  const [align, setAlign] = useState("stretch");
  const [gap, setGap] = useState(8);

  const items = ["A", "B", "C"];

  return (
    <Card className="my-6">
      <CardHeader>
        <CardTitle className="text-base">Flexbox Playground</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="controls">
          <TabsList>
            <TabsTrigger value="controls">Controls</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          <TabsContent value="controls">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                Direction
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
                >
                  <option value="row">row</option>
                  <option value="column">column</option>
                  <option value="row-reverse">row-reverse</option>
                  <option value="column-reverse">column-reverse</option>
                </select>
              </label>
              <label className="text-sm">
                Justify Content
                <select
                  value={justify}
                  onChange={(e) => setJustify(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
                >
                  {["flex-start", "center", "flex-end", "space-between", "space-around"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                Align Items
                <select
                  value={align}
                  onChange={(e) => setAlign(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
                >
                  {["stretch", "flex-start", "center", "flex-end"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                Gap: {gap}px
                <input
                  type="range"
                  min={0}
                  max={32}
                  value={gap}
                  onChange={(e) => setGap(Number(e.target.value))}
                  className="mt-1 w-full"
                />
              </label>
            </div>
          </TabsContent>
          <TabsContent value="preview">
            <div
              className="flex min-h-48 rounded-lg border border-border bg-muted/30 p-4"
              style={{
                flexDirection: direction as React.CSSProperties["flexDirection"],
                justifyContent: justify as React.CSSProperties["justifyContent"],
                alignItems: align as React.CSSProperties["alignItems"],
                gap,
              }}
            >
              {items.map((item) => (
                <div
                  key={item}
                  className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold"
                >
                  {item}
                </div>
              ))}
            </div>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-muted/50 p-3 font-mono text-xs">
{`display: flex;
flex-direction: ${direction};
justify-content: ${justify};
align-items: ${align};
gap: ${gap}px;`}
            </pre>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
