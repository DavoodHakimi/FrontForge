"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuizQuestion } from "@/types/lesson";
import { useProgress } from "@/hooks/use-progress";
import { makeLessonKey } from "@/lib/progress";
import { cn } from "@/lib/utils";

interface QuizSectionProps {
  questions: QuizQuestion[];
  phaseSlug: string;
  lessonSlug: string;
}

export function QuizSection({ questions, phaseSlug, lessonSlug }: QuizSectionProps) {
  const { completeLesson } = useProgress();
  const key = makeLessonKey(phaseSlug, lessonSlug);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (questions.length === 0) return null;

  const score = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
    0
  );

  function handleSubmit() {
    const finalScore = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
      0
    );
    setSubmitted(true);
    const pct = Math.round((finalScore / questions.length) * 100);
    if (pct >= 60) {
      completeLesson(key, pct);
    }
  }

  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  return (
    <section className="my-8">
      <h2 className="mb-4 text-xl font-semibold">Quiz</h2>
      <div className="space-y-4">
        {questions.map((q, qi) => (
          <Card key={qi}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                {qi + 1}. {q.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {q.options.map((option, oi) => {
                const selected = answers[qi] === oi;
                const isCorrect = oi === q.correct;
                const showResult = submitted;

                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                      selected && !showResult && "border-primary bg-primary/5",
                      showResult && isCorrect && "border-emerald-500 bg-emerald-500/10",
                      showResult && selected && !isCorrect && "border-rose-500 bg-rose-500/10",
                      !selected && !showResult && "border-border hover:bg-muted/50"
                    )}
                  >
                    {showResult && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    )}
                    {showResult && selected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    )}
                    {option}
                  </button>
                );
              })}
              {submitted && q.explanation && (
                <p className="mt-2 text-xs text-muted-foreground">{q.explanation}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {!submitted ? (
        <Button
          className="mt-4"
          disabled={!allAnswered}
          onClick={handleSubmit}
        >
          Submit Quiz
        </Button>
      ) : (
        <div className="mt-4 rounded-lg border border-border bg-muted/30 p-4 text-sm">
          Score: <strong>{score}/{questions.length}</strong>
          {score / questions.length >= 0.6 ? (
            <span className="ml-2 text-emerald-600 dark:text-emerald-400">
              Lesson marked complete!
            </span>
          ) : (
            <span className="ml-2 text-muted-foreground">
              Score 60% or higher to complete the lesson.
            </span>
          )}
        </div>
      )}
    </section>
  );
}
