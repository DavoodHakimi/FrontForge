import Link from "next/link";
import { ArrowRight, BookOpen, Target, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { getPhases, getTotalLessonCount } from "@/lib/content";
import { formatPhaseSlug, getLessonPath } from "@/lib/utils";

export default function DashboardPage() {
  const phases = getPhases();
  const totalLessons = getTotalLessonCount();
  const firstLesson = phases[0]?.lessons[0];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Learn frontend by building real features. Start where you left off or pick a new lesson.
        </p>
      </div>

      <DashboardStats totalLessons={totalLessons} phases={phases} />

      {firstLesson && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5" />
              Get Started
            </CardTitle>
            <CardDescription>Start with: {firstLesson.title}</CardDescription>
          </CardHeader>
          <CardContent>
            <Link
              href={getLessonPath(formatPhaseSlug(0), firstLesson.slug)}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Start Course
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      )}

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Course Phases</h2>
          <Link href="/course" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {phases.slice(0, 4).map((phase) => (
            <Link key={phase.slug} href={`/course/${phase.slug}`}>
              <Card className="h-full transition-colors hover:bg-accent/30">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    Phase {phase.id}
                  </Badge>
                  <CardTitle className="text-base">{phase.title}</CardTitle>
                  <CardDescription>{phase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    {phase.lessons.length} lessons
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/challenges">
          <Card className="transition-colors hover:bg-accent/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4" />
                Challenges
              </CardTitle>
              <CardDescription>Practice with hands-on coding challenges</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/course">
          <Card className="transition-colors hover:bg-accent/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="h-4 w-4" />
                Full Course
              </CardTitle>
              <CardDescription>Browse all phases and lessons</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
