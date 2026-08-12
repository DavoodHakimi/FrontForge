"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function EventLoopSimulator() {
  const [log, setLog] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  async function runDemo() {
    setRunning(true);
    setLog([]);

    const steps = [
      "Call stack: main() starts",
      "Call stack: console.log('sync')",
      "Output: sync",
      "Web APIs: setTimeout(0) registered",
      "Call stack: main() finishes",
      "Microtask queue: Promise.then() runs",
      "Output: microtask",
      "Task queue: setTimeout callback runs",
      "Output: timeout",
    ];

    for (const step of steps) {
      await new Promise((r) => setTimeout(r, 600));
      setLog((prev) => [...prev, step]);
    }
    setRunning(false);
  }

  return (
    <Card className="my-6">
      <CardHeader>
        <CardTitle className="text-base">Event Loop Simulator</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-muted-foreground">
          JavaScript is single-threaded. Sync code runs first, then microtasks (Promises), then
          macrotasks (setTimeout). Click run to watch the order.
        </p>
        <button
          type="button"
          onClick={runDemo}
          disabled={running}
          className="mb-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {running ? "Running..." : "Run Demo"}
        </button>
        <div className="space-y-1 rounded-lg border border-border bg-muted/30 p-4 font-mono text-xs">
          {log.length === 0 && (
            <p className="text-muted-foreground">Click Run Demo to start...</p>
          )}
          {log.map((entry, i) => (
            <div key={i} className="text-foreground">
              <span className="text-muted-foreground mr-2">{i + 1}.</span>
              {entry}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
