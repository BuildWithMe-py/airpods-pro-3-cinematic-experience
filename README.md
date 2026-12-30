# AirPods Pro 3 — Cinematic Experience

A premium, cinematic product website for AirPods Pro 3, featuring immersive scroll-driven animations, editorial storytelling, and refined visual design.

Built with Next.js, React, TypeScript, and HTML Canvas to create an interactive product experience inspired by modern Apple-style product storytelling.

## Overview

This project explores a cinematic approach to product presentation, transforming traditional website scrolling into an immersive visual journey.

The experience combines a frame-by-frame animation sequence with carefully designed storytelling sections, smooth transitions, and responsive layouts.

### Key Features

- **120-Frame Cinematic Animation:** Scroll-controlled product animation using a frame sequence.
- **Canvas Rendering:** Efficient rendering of animation frames.
- **Interactive Scrollytelling:** Five storytelling chapters that guide visitors through the product experience.
- **Editorial Feature Sections:** Dedicated visual compositions highlighting product features.
- **Premium Visual Direction:** Minimalist monochromatic design with refined typography and spacing.
- **Responsive Layout:** Adapted for desktop, tablet, and mobile screens.
- **Motion Accessibility:** Reduced-motion support for users who prefer less animation.
- **Product Showcase:** Dedicated AirPods Pro 3 presentation and purchase section.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI development |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| HTML Canvas | Frame-by-frame animation |
| CSS | Visual effects and transitions |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/BuildWithMe-py/airpods-pro-3-cinematic-experience.git
```

Navigate into the project:

```bash
cd airpods-pro-3-cinematic-experience
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
airpods-pro-3-cinematic-experience/
├── app/
│   ├── _components/
│   │   └── airpods/
│   │       ├── BuySection.tsx
│   │       ├── FeaturesSection.tsx
│   │       ├── Reveal.tsx
│   │       ├── ScrollSequence.tsx
│   │       ├── SiteNav.tsx
│   │       ├── frameStore.ts
│   │       └── story.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── images/
│       ├── buy/
│       └── hero/
└── package.json
```

## Animation Experience

The hero experience uses a sequence of 120 rendered image frames.

As visitors scroll, the animation progresses through the sequence, creating the illusion of a continuously evolving product visual.

The implementation also considers image loading, rendering performance, responsive behavior, and reduced-motion preferences.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run lint checks |

## Deployment

The project can be deployed through [Vercel](https://vercel.com/).

1. Import the GitHub repository into Vercel.
2. Allow Vercel to detect the Next.js framework.
3. Deploy the project.

For additional information, refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Project

**Repository:** [BuildWithMe-py/airpods-pro-3-cinematic-experience](https://github.com/BuildWithMe-py/airpods-pro-3-cinematic-experience)

---

*An exploration of immersive web experiences, cinematic storytelling, and scroll-driven interaction.*