import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Lesson, LessonFrontmatter, LessonMeta, Phase } from "@/types/lesson";
import { formatPhaseSlug, slugify } from "@/lib/utils";

const CONTENT_DIR = path.join(process.cwd(), "content");

const VALID_DIFFICULTIES = new Set(["beginner", "intermediate", "advanced"]);
const VALID_INTERACTIVE_WIDGETS = new Set([
  "dom-viewer",
  "box-model",
  "flexbox-playground",
  "grid-playground",
  "responsive-viewer",
  "event-loop",
  "react-render",
  "routing-visualizer",
]);

const PHASE_DESCRIPTIONS: Record<number, { title: string; description: string }> = {
  0: {
    title: "Browser Fundamentals",
    description: "Understand how the browser works — HTTP, rendering, DOM, and the event loop.",
  },
  1: {
    title: "Next.js Fundamentals",
    description: "Project structure, App Router, routing, layouts, and components.",
  },
  2: {
    title: "Tailwind & Layout",
    description: "Utility-first CSS, flexbox, grid, responsive design, and dark mode.",
  },
  3: {
    title: "TypeScript",
    description: "Types, interfaces, utility types, generics, and narrowing.",
  },
  4: {
    title: "JavaScript by Features",
    description: "Learn JS through real features: search, timers, storage, filtering, and more.",
  },
  5: {
    title: "React",
    description: "JSX, components, props, state, events, lists, forms, and hooks.",
  },
  6: {
    title: "Real Components",
    description: "Build production UI patterns: sidebar, modal, toast, tabs, and more.",
  },
  7: {
    title: "Advanced React",
    description: "Context, custom hooks, memoization, performance, and rendering.",
  },
  8: {
    title: "Advanced Next.js",
    description: "Server vs client components, streaming, caching, and metadata.",
  },
  9: {
    title: "Polish & Deployment",
    description: "Accessibility, animations, performance, Lighthouse, and deployment.",
  },
};

function getPhaseDirs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((dir) => dir.startsWith("phase-"))
    .sort((a, b) => {
      const numA = parseInt(a.replace("phase-", ""), 10);
      const numB = parseInt(b.replace("phase-", ""), 10);
      return numA - numB;
    });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getStringArray(value: unknown, field: string, filePath: string): string[] {
  if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) {
    throw new Error(`${filePath}: frontmatter field '${field}' must be an array of strings.`);
  }
  return value;
}

function getOptionalString(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  return typeof value === "string" ? value : undefined;
}

function parseQuiz(
  value: unknown,
  filePath: string
): LessonFrontmatter["quiz"] {
  if (!Array.isArray(value)) {
    throw new Error(`${filePath}: frontmatter field 'quiz' must be an array.`);
  }

  return value.map((item, index) => {
    if (!isRecord(item)) {
      throw new Error(`${filePath}: quiz[${index}] must be an object.`);
    }
    const question = item.question;
    const options = item.options;
    const correct = item.correct;
    const explanation = item.explanation;

    if (typeof question !== "string" || question.length === 0) {
      throw new Error(`${filePath}: quiz[${index}].question must be a non-empty string.`);
    }
    if (!Array.isArray(options) || options.some((opt) => typeof opt !== "string")) {
      throw new Error(`${filePath}: quiz[${index}].options must be an array of strings.`);
    }
    if (typeof correct !== "number" || !Number.isInteger(correct)) {
      throw new Error(`${filePath}: quiz[${index}].correct must be an integer index.`);
    }
    if (correct < 0 || correct >= options.length) {
      throw new Error(
        `${filePath}: quiz[${index}].correct is out of range for options length ${options.length}.`
      );
    }
    if (explanation !== undefined && typeof explanation !== "string") {
      throw new Error(`${filePath}: quiz[${index}].explanation must be a string when provided.`);
    }

    return {
      question,
      options,
      correct,
      explanation: getOptionalString(explanation),
    };
  });
}

function parseFrontmatter(
  data: unknown,
  filePath: string,
  phaseSlug: string
): LessonFrontmatter {
  if (!isRecord(data)) {
    throw new Error(`${filePath}: frontmatter must be an object.`);
  }

  const title = data.title;
  const slug = data.slug;
  const phase = data.phase;
  const phaseTitle = data.phaseTitle;
  const order = data.order;
  const duration = data.duration;
  const difficulty = data.difficulty;
  const objectives = data.objectives;
  const interactive = data.interactive;
  const hints = data.hints;
  const challenge = data.challenge;
  const solution = data.solution;
  const nextLesson = data.nextLesson;
  const quiz = data.quiz;

  if (typeof title !== "string" || title.length === 0) {
    throw new Error(`${filePath}: frontmatter field 'title' must be a non-empty string.`);
  }
  if (slug !== undefined && typeof slug !== "string") {
    throw new Error(`${filePath}: frontmatter field 'slug' must be a string when provided.`);
  }
  if (phase !== undefined && (typeof phase !== "number" || !Number.isInteger(phase))) {
    throw new Error(`${filePath}: frontmatter field 'phase' must be an integer when provided.`);
  }
  if (typeof phaseTitle !== "string" || phaseTitle.length === 0) {
    throw new Error(`${filePath}: frontmatter field 'phaseTitle' must be a non-empty string.`);
  }
  if (typeof order !== "number" || !Number.isInteger(order)) {
    throw new Error(`${filePath}: frontmatter field 'order' must be an integer.`);
  }
  if (typeof duration !== "string" || duration.length === 0) {
    throw new Error(`${filePath}: frontmatter field 'duration' must be a non-empty string.`);
  }
  if (typeof difficulty !== "string" || !VALID_DIFFICULTIES.has(difficulty)) {
    throw new Error(
      `${filePath}: frontmatter field 'difficulty' must be one of ${Array.from(VALID_DIFFICULTIES).join(", "
      )}.`
    );
  }
  if (interactive !== undefined && !VALID_INTERACTIVE_WIDGETS.has(String(interactive))) {
    throw new Error(
      `${filePath}: frontmatter field 'interactive' must be one of ${Array.from(
        VALID_INTERACTIVE_WIDGETS
      ).join(", ")} when provided.`
    );
  }
  if (typeof challenge !== "string") {
    throw new Error(`${filePath}: frontmatter field 'challenge' must be a string.`);
  }
  if (typeof solution !== "string") {
    throw new Error(`${filePath}: frontmatter field 'solution' must be a string.`);
  }
  if (nextLesson !== undefined && nextLesson !== null && typeof nextLesson !== "string") {
    throw new Error(`${filePath}: frontmatter field 'nextLesson' must be a string or null.`);
  }

  return {
    title,
    slug: slug ?? slugify(path.basename(filePath, ".mdx")),
    phase: phase ?? parseInt(phaseSlug.replace("phase-", ""), 10),
    phaseTitle,
    order,
    duration,
    difficulty: difficulty as LessonFrontmatter["difficulty"],
    objectives: getStringArray(objectives, "objectives", filePath),
    interactive: getOptionalString(interactive) as LessonFrontmatter["interactive"],
    hints: getStringArray(hints, "hints", filePath),
    challenge,
    solution,
    nextLesson: nextLesson === null ? null : getOptionalString(nextLesson),
    quiz: parseQuiz(quiz, filePath),
  };
}

function parseLessonFile(filePath: string, phaseSlug: string): Lesson {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const fm = parseFrontmatter(data, filePath, phaseSlug);

  return {
    ...fm,
    slug: fm.slug,
    content: content.trim(),
    filePath,
    phase: fm.phase,
  };
}

export function getAllLessons(): Lesson[] {
  const lessons: Lesson[] = [];

  for (const phaseDir of getPhaseDirs()) {
    const phasePath = path.join(CONTENT_DIR, phaseDir);
    const files = fs
      .readdirSync(phasePath)
      .filter((f) => f.endsWith(".mdx"))
      .sort();

    for (const file of files) {
      lessons.push(parseLessonFile(path.join(phasePath, file), phaseDir));
    }
  }

  const knownSlugs = new Set(lessons.map((lesson) => lesson.slug));
  for (const lesson of lessons) {
    if (typeof lesson.nextLesson === "string" && !knownSlugs.has(lesson.nextLesson)) {
      throw new Error(
        `${lesson.filePath}: nextLesson '${lesson.nextLesson}' does not match any lesson slug in content/.`
      );
    }
  }

  return lessons.sort((a, b) => a.phase - b.phase || a.order - b.order);
}

export function getLessonMetaList(): LessonMeta[] {
  return getAllLessons().map((lesson) => ({
    slug: lesson.slug,
    title: lesson.title,
    order: lesson.order,
    duration: lesson.duration,
    difficulty: lesson.difficulty,
    phase: lesson.phase,
    phaseSlug: formatPhaseSlug(lesson.phase),
  }));
}

export function getPhases(): Phase[] {
  const lessons = getAllLessons();
  const phaseMap = new Map<number, LessonMeta[]>();

  for (const lesson of lessons) {
    const meta: LessonMeta = {
      slug: lesson.slug,
      title: lesson.title,
      order: lesson.order,
      duration: lesson.duration,
      difficulty: lesson.difficulty,
      phase: lesson.phase,
      phaseSlug: formatPhaseSlug(lesson.phase),
    };

    if (!phaseMap.has(lesson.phase)) {
      phaseMap.set(lesson.phase, []);
    }
    phaseMap.get(lesson.phase)!.push(meta);
  }

  return Array.from(phaseMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([id, phaseLessons]) => {
      const info = PHASE_DESCRIPTIONS[id] ?? {
        title: `Phase ${id}`,
        description: "",
      };
      return {
        id,
        slug: formatPhaseSlug(id),
        title: info.title,
        description: info.description,
        lessons: phaseLessons.sort((a, b) => a.order - b.order),
      };
    });
}

export function getPhase(phaseSlug: string): Phase | undefined {
  return getPhases().find((p) => p.slug === phaseSlug);
}

export function getLesson(phaseSlug: string, lessonSlug: string): Lesson | undefined {
  return getAllLessons().find(
    (l) => formatPhaseSlug(l.phase) === phaseSlug && l.slug === lessonSlug
  );
}

export function getAdjacentLessons(phaseSlug: string, lessonSlug: string) {
  const all = getAllLessons();
  const index = all.findIndex(
    (l) => formatPhaseSlug(l.phase) === phaseSlug && l.slug === lessonSlug
  );

  if (index === -1) return { prev: undefined, next: undefined };

  return {
    prev: index > 0 ? all[index - 1] : undefined,
    next: index < all.length - 1 ? all[index + 1] : undefined,
  };
}

export function getTotalLessonCount(): number {
  return getAllLessons().length;
}
