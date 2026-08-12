"use client";

import { useState } from "react";
import { Lightbulb, Lock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProgress } from "@/hooks/use-progress";
import { makeLessonKey } from "@/lib/progress";

interface HintSectionProps {
  hints: string[];
  phaseSlug: string;
  lessonSlug: string;
}

export function HintSection({ hints, phaseSlug, lessonSlug }: HintSectionProps) {
  const { progress, showHint } = useProgress();
  const key = makeLessonKey(phaseSlug, lessonSlug);
  const revealed = progress?.lessons[key]?.hintsRevealed ?? 0;

  if (hints.length === 0) return null;

  return (
    <section className="my-8">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
        <Lightbulb className="h-5 w-5 text-amber-500" />
        Hints
      </h2>
      <div className="space-y-3">
        {hints.map((hint, i) => {
          const isRevealed = i < revealed;
          return (
            <Card key={i} className={!isRevealed ? "opacity-60" : ""}>
              <CardHeader className="py-3">
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                  {isRevealed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  )}
                  Hint {i + 1}
                </CardTitle>
              </CardHeader>
              {isRevealed && (
                <CardContent className="pt-0 text-sm text-muted-foreground">{hint}</CardContent>
              )}
            </Card>
          );
        })}
      </div>
      {revealed < hints.length && (
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => showHint(key)}
        >
          Reveal Hint {revealed + 1}
        </Button>
      )}
    </section>
  );
}
