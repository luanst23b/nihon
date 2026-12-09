---
name: haru-ui-polish
description: >-
  Use this skill when designing, updating, or auditing frontend UI pages and
  components in Haru Japanese to enforce the Washi & Matcha aesthetic, prevent
  generic "AI slop" layouts, and verify bilingual Vietnamese/Japanese legibility
  across desktop, laptop, and mobile viewports.
---

# Haru UI Polish & Design Critique (`Impeccable` + `DESIGN.md` Adapted)

Follow this checklist whenever editing components in `frontend/src/`.

## 1. Load Project Design Contract
1. Read `DESIGN.md` at the repository root and check `frontend/src/app/globals.css` before choosing colors, fonts, radii, or shadows.
2. Never introduce harsh default Tailwind colors (`bg-blue-600`, cold `bg-slate-900`) unless intentionally matched to Haru's Washi (`#f6f4ed`), Matcha (`#26563e`), Sand (`#f4efe2`), or Gold (`#b58939`) palette.

## 2. Anti-Slop & Bilingual EdTech Rules
1. **No cramped sidebars or sudden horizontal jumps**: Preserve desktop `w-[68px]` hover-expand overlay behavior in `app-shell.tsx` and wide desktop container spacing (`max-w-[1720px]`).
2. **Japanese + Vietnamese clarity**:
   - Keep `<ruby>` Furigana `<rt>` crisp and uncrowded.
   - Use Unicode arrows (`→`, `↔`) instead of raw LaTeX notation inside user-facing Vietnamese text.
   - Avoid overlapping decorative SVGs over clickable controls (`pointer-events-none` required on ornaments).
3. **Mobile & Laptop Ergonomics**:
   - Interactive tap targets must be comfortable on phones (`min-h-9` / `h-10+`).
   - Tables (`vocabulary`, `pricing`) must wrap cleanly in `overflow-x-auto` containers.
   - Keep floating chatbox/toolbars clear of the fixed mobile bottom nav (`bottom-18` on `< lg`).

## 3. Verification Step
Before finishing any frontend UI change:
1. Run `Set-Location E:\web2244\nihon\frontend; npx tsc --noEmit; npx eslint src; npm run build`.
2. Confirm `0` TypeScript errors, `0` ESLint warnings/errors, and clean Next.js route compilation.

