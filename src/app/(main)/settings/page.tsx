"use client";

import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useProgress } from "@/hooks/use-progress";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const { reset } = useProgress();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => setMounted(true), []);

  function handleReset() {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    reset();
    setConfirmReset(false);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Customize your learning experience. All data is stored locally in your browser.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Appearance</CardTitle>
          <CardDescription>Choose your preferred color theme</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {mounted && (
              <div className="flex gap-2">
                {(["light", "dark", "system"] as const).map((t) => (
                  <Button
                    key={t}
                    variant={theme === t ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTheme(t)}
                    className="capitalize"
                  >
                    {t}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Data & Storage</CardTitle>
          <CardDescription>
            Progress, quiz scores, and streaks are saved in LocalStorage. No account required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Resetting progress will permanently delete all lesson completion data, quiz scores,
                and your streak.
              </p>
              <Button
                variant={confirmReset ? "destructive" : "outline"}
                size="sm"
                onClick={handleReset}
                onBlur={() => setConfirmReset(false)}
              >
                {confirmReset ? "Confirm Reset" : "Reset All Progress"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">About FrontForge</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            FrontForge is an interactive frontend learning platform built for backend and ML
            engineers who want to build polished web applications.
          </p>
          <p>
            Built with Next.js, TypeScript, Tailwind CSS, and MDX. Educational content lives in
            <code className="mx-1 rounded bg-muted px-1.5 py-0.5 text-xs">/content</code> and is
            independent from the application code.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
