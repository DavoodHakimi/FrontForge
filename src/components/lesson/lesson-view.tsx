import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MdxContent } from "@/components/mdx/mdx-content";
import { HintSection } from "@/components/lesson/hint-section";
import { SolutionSection } from "@/components/lesson/solution-section";
import { QuizSection } from "@/components/lesson/quiz-section";
import { InteractiveWidget } from "@/components/widgets/interactive-widget";
import type { Lesson } from "@/types/lesson";
import { formatPhaseSlug, getDifficultyColor, getLessonPath } from "@/lib/utils";

interface LessonViewProps {
  lesson: Lesson;
  prev?: Lesson;
  next?: Lesson;
}

export function LessonView({ lesson, prev, next }: LessonViewProps) {
  const phaseSlug = formatPhaseSlug(lesson.phase);

  return (
    <article>
      <div className="mb-2 text-sm text-muted-foreground">
        Phase {lesson.phase} · {lesson.phaseTitle}
      </div>
      <h1 className="mb-4 text-3xl font-bold tracking-tight">{lesson.title}</h1>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <Badge variant="outline" className="gap-1">
          <Clock className="h-3 w-3" />
          {lesson.duration}
        </Badge>
        <Badge variant="outline" className={getDifficultyColor(lesson.difficulty)}>
          {lesson.difficulty}
        </Badge>
      </div>

      {lesson.objectives.length > 0 && (
        <section className="mb-8 rounded-xl border border-border bg-muted/20 p-6">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <Target className="h-4 w-4" />
            Learning Objectives
          </h2>
          <ul className="space-y-1.5">
            {lesson.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {obj}
              </li>
            ))}
          </ul>
        </section>
      )}

      <MdxContent source={lesson.content} />

      {lesson.interactive && <InteractiveWidget type={lesson.interactive} />}

      <section className="my-8">
        <h2 className="mb-4 text-xl font-semibold">Challenge</h2>
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
            {lesson.challenge}
          </pre>
        </div>
      </section>

      <HintSection hints={lesson.hints} phaseSlug={phaseSlug} lessonSlug={lesson.slug} />
      <SolutionSection
        solution={lesson.solution}
        phaseSlug={phaseSlug}
        lessonSlug={lesson.slug}
      />

      <section className="my-8">
        <h2 className="mb-4 text-xl font-semibold">Summary</h2>
        <p className="text-muted-foreground leading-7">
          You&apos;ve learned the core concepts behind {lesson.title.toLowerCase()}.
          Apply this knowledge in the challenge above, then continue to the next lesson.
        </p>
      </section>

      <QuizSection
        questions={lesson.quiz}
        phaseSlug={phaseSlug}
        lessonSlug={lesson.slug}
      />

      <nav className="mt-12 flex items-center justify-between border-t border-border pt-8">
        {prev ? (
          <Link
            href={getLessonPath(formatPhaseSlug(prev.phase), prev.slug)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {prev.title}
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={getLessonPath(formatPhaseSlug(next.phase), next.slug)}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            {next.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
