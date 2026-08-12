# FrontForge

Interactive frontend learning platform for backend and ML engineers. Learn Next.js, React, TypeScript, and more by building real features.

## Tech Stack

- **Next.js** (App Router) — routing, layouts, server components
- **TypeScript** — type safety
- **Tailwind CSS** — utility-first styling
- **MDX** — lesson content independent from application code
- **LocalStorage** — progress tracking (no backend required)
- **Framer Motion** — animations
- **next-themes** — light/dark mode

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project Structure

```
content/              # MDX lesson files (phase-0, phase-1, ...)
src/
  app/(main)/         # App routes with shared shell layout
  components/         # UI, lesson, widget, and layout components
  lib/                # Content loader, progress tracking, utilities
  types/              # TypeScript definitions
```

## Adding Lessons

Create an MDX file in `content/phase-N/` with frontmatter:

```yaml
---
title: "Lesson Title"
slug: lesson-slug
phase: 0
phaseTitle: "Phase Title"
order: 1
duration: "15 min"
difficulty: beginner
objectives: []
hints: []
challenge: |
  Your challenge text...
solution: |
  Your solution...
quiz: []
---
```

The theory content goes in the MDX body below the frontmatter.

## Course Phases

0. Browser Fundamentals
1. Next.js Fundamentals
2. Tailwind & Layout
3. TypeScript
4. JavaScript by Features
5. React
6. Real Components
7. Advanced React
8. Advanced Next.js
9. Polish & Deployment

## License

Private — personal learning project.
