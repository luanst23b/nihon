---
name: haru-motion-craft
description: >-
  Use this skill when building or refining UI animations, card hover physics,
  modal/drawer transitions, flashcard flips, or interactive learning feedback
  with Framer Motion and Tailwind CSS in Haru Japanese.
---

# Haru Motion & Micro-Interaction Craft (`emilkowalski/skills` Adapted)

Keep motion purposeful, responsive, and battery-friendly across desktop and mobile devices.

## 1. Timing & Easing Standards
1. **Prefer fast, crisp curves**: Use `duration: 0.18`–`0.24` with `[0.22, 1, 0.36, 1]` (`ease-out`) for entrances, tabs, and popovers. Reserve slower loops (`4s+`) strictly for subtle ambient indicators (`animate-float-slow`).
2. **Instant press feedback**: Interactive buttons and cards should feel tactile via subtle `active:scale-[0.98]` or `hover:-translate-y-0.5`.
3. **Never animate layout properties unnecessarily**: Animate `transform` and `opacity` instead of `width`, `height`, `top`, or `left` wherever possible (desktop hover rail uses fixed overlay so main content never reflows).

## 2. EdTech Focus Discipline (React Bits / Motion Restraint)
1. Use lightweight Framer Motion (`framer-motion` already installed) or CSS keyframes instead of adding heavy GSAP or WebGL background canvas dependencies that drain mobile battery or obscure Kanji/Kana reading.
2. Keep text selectable and crisp on `Tilt3DCard`, `VocabFlashcards`, and `HaruAiAvatar3D`.
3. Always honor `prefers-reduced-motion` (`.animate-page-enter`, `.animate-float-slow`, and Framer Motion interactions).

## 3. Validation
Verify after edits:
1. `Set-Location E:\web2244\nihon\frontend; npx tsc --noEmit; npx eslint src`
2. Ensure no `Math.random()` or non-idempotent state mutations occur during React 19 render.

