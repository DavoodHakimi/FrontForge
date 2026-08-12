import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getPhases } from "@/lib/content";

export default function CoursePage() {
  const phases = getPhases();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Course</h1>
        <p className="mt-2 text-muted-foreground">
          Ten phases from browser fundamentals to deployment. Each lesson includes theory, a
          challenge, hints, and a quiz.
        </p>
      </div>

      <div className="space-y-4">
        {phases.map((phase) => (
          <Link key={phase.slug} href={`/course/${phase.slug}`}>
            <Card className="transition-colors hover:bg-accent/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">Phase {phase.id}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {phase.lessons.length} lessons
                  </span>
                </div>
                <CardTitle>{phase.title}</CardTitle>
                <CardDescription>{phase.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-primary">
                  View lessons
                  <ChevronRight className="ml-1 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
