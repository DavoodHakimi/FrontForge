"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/hooks/use-progress";
import type { Phase } from "@/types/lesson";
import { makeLessonKey } from "@/lib/progress";

interface ProgressOverviewProps {
  phases: Phase[];
  totalLessons: number;
}

export function ProgressOverview({ phases, totalLessons }: ProgressOverviewProps) {
  const { progress } = useProgress();

  const completedCount = progress
    ? Object.values(progress.lessons).filter((l) => l.completed).length
    : 0;
  const percentComplete =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Overall Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {completedCount} of {totalLessons} lessons completed
            </span>
            <span className="font-medium">{percentComplete}%</span>
          </div>
          <Progress value={percentComplete} />
        </CardContent>
      </Card>

      <div className="space-y-4">
        {phases.map((phase) => {
          const phaseCompleted = phase.lessons.filter(
            (l) => progress?.lessons[makeLessonKey(phase.slug, l.slug)]?.completed
          ).length;
          const phasePercent =
            phase.lessons.length > 0
              ? Math.round((phaseCompleted / phase.lessons.length) * 100)
              : 0;

          return (
            <Card key={phase.slug}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">
                    Phase {phase.id}: {phase.title}
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">
                    {phaseCompleted}/{phase.lessons.length}
                  </span>
                </div>
                <Progress value={phasePercent} className="mt-2" />
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {phase.lessons.map((lesson) => {
                    const done =
                      progress?.lessons[makeLessonKey(phase.slug, lesson.slug)]?.completed;
                    return (
                      <li key={lesson.slug} className="flex items-center gap-2 text-sm">
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className={done ? "text-foreground" : "text-muted-foreground"}>
                          {lesson.title}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}
