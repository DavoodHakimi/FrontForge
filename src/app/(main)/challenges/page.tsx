import Link from "next/link";
import { Target } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAllLessons } from "@/lib/content";
import { formatPhaseSlug, getLessonPath, getDifficultyColor } from "@/lib/utils";

export default function ChallengesPage() {
  const lessons = getAllLessons();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Challenges</h1>
        <p className="mt-2 text-muted-foreground">
          Hands-on coding challenges from every lesson. Open a lesson to attempt the challenge,
          use progressive hints, and check your solution.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {lessons.map((lesson) => (
          <Link
            key={`${lesson.phase}-${lesson.slug}`}
            href={getLessonPath(formatPhaseSlug(lesson.phase), lesson.slug)}
          >
            <Card className="h-full transition-colors hover:bg-accent/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Phase {lesson.phase}</Badge>
                  <span className={`text-xs capitalize ${getDifficultyColor(lesson.difficulty)}`}>
                    {lesson.difficulty}
                  </span>
                </div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Target className="h-4 w-4 text-primary" />
                  {lesson.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {lesson.challenge.split("\n")[0]}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{lesson.duration}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
