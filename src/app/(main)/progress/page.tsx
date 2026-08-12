import { ProgressOverview } from "@/components/progress/progress-overview";
import { getPhases, getTotalLessonCount } from "@/lib/content";

export default function ProgressPage() {
  const phases = getPhases();
  const totalLessons = getTotalLessonCount();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Progress</h1>
        <p className="mt-2 text-muted-foreground">
          Track your learning journey across all phases. Progress is saved locally in your browser.
        </p>
      </div>

      <ProgressOverview phases={phases} totalLessons={totalLessons} />
    </div>
  );
}
