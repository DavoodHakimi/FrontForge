# FrontForge PRD & Context

## Vision

FrontForge is an interactive frontend learning platform built with
Next.js that teaches frontend by having the learner build real features.
Every lesson contains: - Theory - Interactive visualization (optional) -
Challenge - Progressive hints - Solution - Summary - Quiz

## Audience

Backend / ML engineers who want enough frontend to build polished
applications.

## Tech Stack

-   Next.js (App Router)
-   TypeScript
-   Tailwind CSS
-   shadcn/ui
-   Framer Motion
-   next-themes
-   Lucide Icons
-   MDX content
-   LocalStorage only (no backend)

## UI

Modern, minimal, responsive, light/dark mode, sidebar + navbar,
dashboard, lesson view.

## Layout

Navbar Sidebar Main lesson area

## Navigation

Dashboard Course Challenges Progress Settings

## Lesson Template

-   Metadata (title, duration, difficulty)
-   Learning objectives
-   Theory
-   Interactive demo
-   Challenge
-   Hint 1
-   Hint 2
-   Hint 3
-   Solution
-   Summary
-   Quiz
-   Next lesson

## Course Phases

0.  Browser Fundamentals
1.  Next.js Fundamentals
2.  Tailwind & Layout
3.  TypeScript
4.  JavaScript by Features
5.  React
6.  Real Components
7.  Advanced React
8.  Advanced Next.js
9.  Polish & Deployment

## Interactive Widgets

DOM viewer CSS Box Model Flexbox Playground Grid Playground Responsive
Viewer Event Loop Simulator React Render Visualizer Routing Visualizer

## Storage

All progress in LocalStorage.

## Content Organization

/content/ phase-0/ phase-1/ Each lesson is an MDX file with frontmatter.

## Design Inspiration

Linear, Vercel, Notion, Raycast, Stripe Docs, Frontend Masters.

## Codex Goal

Build a reusable LMS where educational content is independent from the
application. Lessons should be loaded from MDX, progress tracked
locally, and the architecture should be extensible.
