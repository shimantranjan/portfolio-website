# Shimant Ranjan — Portfolio

> Personal portfolio website crafted with obsession. Built for performance, 
> designed for impact.

![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

**Live →** [shimantranjan.vercel.app](https://shimantranjan.vercel.app)

---

## Overview

A dark luxury-minimal developer portfolio featuring cinematic scroll animations, 
3D card interactions, a custom cursor system, and a deep space aesthetic. 
Every interaction is intentional. Every transition has weight.

---

## Features

- **Smooth Scroll** — Lenis-powered scroll with spring physics and momentum
- **Starfield Background** — Canvas-based animated star field with twinkling
- **Custom Cursor** — Two-layer magnetic cursor with blend-mode inversion on hover
- **3D Project Cards** — Perspective tilt tracking mouse position with spring damping
- **Scroll Animations** — Every section entrance uses blur + translate with useInView
- **Magnetic Buttons** — CTA buttons that pull toward the cursor within proximity
- **Glass Morphism** — Consistent glass card system with backdrop-blur throughout
- **Animated Timeline** — scroll-driven SVG line draw for Experience section
- **Skills Marquee** — Infinite horizontal ticker with pause-on-hover
- **Scroll Progress Bar** — 1px accent line at top filling with scroll depth

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion + Lenis |
| Icons | Lucide React |
| Font | Instrument Serif + Geist Mono |
| Deployment | Vercel |

---

## Project Structure
```text
src/
├── app/
│   ├── layout.tsx        # Root layout, fonts, StarField
│   └── page.tsx          # Page composition
└── components/
    ├── sections/
    │   ├── Hero.tsx
    │   ├── About.tsx
    │   ├── Skills.tsx
    │   ├── Experience.tsx
    │   ├── Projects.tsx
    │   ├── Achievements.tsx
    │   ├── GithubSection.tsx
    │   └── Contact.tsx
    └── ui/
        ├── StarField.tsx
        ├── MagneticButton.tsx
        ├── ProjectCard.tsx
        └── SmoothScroller.tsx
```
---

## Getting Started
```bash
# Clone the repo
git clone https://github.com/shimantranjan/portfolio-website.git
cd portfolio-website

# Install dependencies
npm install

# Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deployment

Deployed on Vercel. Every push to `main` triggers an automatic redeploy.
```bash
# Push changes
git add .
git commit -m "your message"
git push
```

---

## License

Not open for reuse or redistribution. You may view the source for inspiration, 
but please build your own — don't clone mine.

---

<p align="center">Designed & built by Shimant Ranjan &nbsp;·&nbsp; 2026</p>
