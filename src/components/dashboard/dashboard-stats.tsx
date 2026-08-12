"use client";

import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/hooks/use-progress";
import type { Phase } from "@/types/lesson";
import { getLessonPath } from "@/lib/utils";
import { makeLessonKey } from "@/lib/progress";

interface DashboardStatsProps {
  totalLessons: number;
  phases: Phase[];
}

export function DashboardStats({ totalLessons, phases }: DashboardStatsProps) {
  const { progress } = useProgress();

  const completedCount = progress
    ? Object.values(progress.lessons).filter((l) => l.completed).length
    : 0;
  const percentComplete =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const continueLesson = progress?.lastVisited
    ? (() => {
        const [phaseSlug, lessonSlug] = progress.lastVisited.split("/");
        for (const phase of phases) {
          const lesson = phase.lessons.find((l) => l.slug === lessonSlug);
          if (lesson) return { phaseSlug, lessonSlug, title: lesson.title };
        }
        return null;
      })()
    : null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Progress</CardDescription>
            <CardTitle className="text-2xl">{percentComplete}%</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={percentComplete} />
            <p className="mt-2 text-xs text-muted-foreground">
              {completedCount} of {totalLessons} lessons
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Streak</CardDescription>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Flame className="h-5 w-5 text-orange-500" />
              {progress?.streak ?? 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Consecutive days active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Phases</CardDescription>
            <CardTitle className="text-2xl">{phases.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">From browser basics to deployment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Lessons</CardDescription>
            <CardTitle className="text-2xl">{totalLessons}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Theory, challenges, and quizzes</p>
          </CardContent>
        </Card>
      </div>

      {continueLesson && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-lg">Continue Learning</CardTitle>
            <CardDescription>{continueLesson.title}</CardDescription>
          </CardHeader>
          <CardContent>
            <Link
              href={getLessonPath(continueLesson.phaseSlug, continueLesson.lessonSlug)}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      )}
    </>
  );
}
