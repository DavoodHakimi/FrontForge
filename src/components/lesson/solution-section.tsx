"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import { makeLessonKey } from "@/lib/progress";

interface SolutionSectionProps {
  solution: string;
  phaseSlug: string;
  lessonSlug: string;
}

export function SolutionSection({ solution, phaseSlug, lessonSlug }: SolutionSectionProps) {
  const { progress, showSolution } = useProgress();
  const key = makeLessonKey(phaseSlug, lessonSlug);
  const revealed = progress?.lessons[key]?.solutionRevealed ?? false;
  const [visible, setVisible] = useState(revealed);

  function handleReveal() {
    showSolution(key);
    setVisible(true);
  }

  return (
    <section className="my-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Solution</h2>
        {visible ? (
          <Button variant="ghost" size="sm" onClick={() => setVisible(false)}>
            <EyeOff className="mr-1 h-4 w-4" /> Hide
          </Button>
        ) : (
          <Button variant="outline" size="sm" onClick={handleReveal}>
            <Eye className="mr-1 h-4 w-4" /> Reveal Solution
          </Button>
        )}
      </div>
      {visible ? (
        <pre className="overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-sm whitespace-pre-wrap">
          {solution}
        </pre>
      ) : (
        <div className="rounded-lg border border-dashed border-border bg-muted/20 p-8 text-center text-sm text-muted-foreground">
          Try the challenge first, then reveal the solution when you&apos;re ready.
        </div>
      )}
    </section>
  );
}
