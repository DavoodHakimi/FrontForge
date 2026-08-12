import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getPhase } from "@/lib/content";
import { getDifficultyColor, getLessonPath } from "@/lib/utils";

interface PhasePageProps {
  params: Promise<{ phaseSlug: string }>;
}

export default async function PhasePage({ params }: PhasePageProps) {
  const { phaseSlug } = await params;
  const phase = getPhase(phaseSlug);

  if (!phase) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-3">
          Phase {phase.id}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">{phase.title}</h1>
        <p className="mt-2 text-muted-foreground">{phase.description}</p>
      </div>

      <div className="space-y-2">
        {phase.lessons.map((lesson, i) => (
          <Link
            key={lesson.slug}
            href={getLessonPath(phase.slug, lesson.slug)}
            className="flex items-center justify-between rounded-xl border border-border p-4 transition-colors hover:bg-accent/30"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-sm font-medium">
                {i + 1}
              </span>
              <div>
                <p className="font-medium">{lesson.title}</p>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {lesson.duration}
                  </span>
                  <span className={getDifficultyColor(lesson.difficulty)}>
                    {lesson.difficulty}
                  </span>
                </div>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const { getPhases } = await import("@/lib/content");
  return getPhases().map((phase) => ({ phaseSlug: phase.slug }));
}
