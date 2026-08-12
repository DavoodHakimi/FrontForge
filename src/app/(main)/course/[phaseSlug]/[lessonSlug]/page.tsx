import { notFound } from "next/navigation";
import { getLesson, getAdjacentLessons } from "@/lib/content";
import { LessonView } from "@/components/lesson/lesson-view";

interface LessonPageProps {
  params: Promise<{ phaseSlug: string; lessonSlug: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { phaseSlug, lessonSlug } = await params;
  const lesson = getLesson(phaseSlug, lessonSlug);

  if (!lesson) notFound();

  const { prev, next } = getAdjacentLessons(phaseSlug, lessonSlug);

  return <LessonView lesson={lesson} prev={prev} next={next} />;
}

export async function generateStaticParams() {
  const { getAllLessons } = await import("@/lib/content");
  const { formatPhaseSlug } = await import("@/lib/utils");

  return getAllLessons().map((lesson) => ({
    phaseSlug: formatPhaseSlug(lesson.phase),
    lessonSlug: lesson.slug,
  }));
}
