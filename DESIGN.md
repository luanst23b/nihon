# DESIGN.md — Haru Japanese Design System

*Format: Structured product design specification (`google-labs-code/design.md` style) for Haru Japanese.*

---

## 1. Visual Direction & Theme
- **Aesthetic**: **Washi & Matcha Editorial** — calm Japanese stationery warmth combined with modern SaaS/EdTech clarity.
- **Core Principles**:
  1. High legibility for mixed **Vietnamese + Japanese (Kanji / Hiragana / Katakana / `<ruby>` Furigana)** content.
  2. Wide-screen breathing room (`max-w-[1720px]`) without jarring layout jumps (auto-collapse hover rail `w-[68px]` → `w-62` overlays main flow cleanly).
  3. Mobile-first ergonomics (`safe-area-inset-bottom` dock navigation, `>= 44px` interactive targets).

---

## 2. Color Tokens (`frontend/src/app/globals.css`)

```yaml
colors:
  background: "#f6f4ed"        # Warm Washi paper base
  surface: "#ffffff"           # Card surface (95% opacity + subtle blur)
  surface_soft: "#fbfaf7"      # Sidebar & soft panels
  surface_sand: "#f4efe2"      # Vocabulary / Washi highlight cards
  foreground: "#1a231c"        # Deep sumi-ink charcoal text
  muted_text: "#626b63"        # Secondary prose & furigana rt
  primary: "#26563e"           # Matcha forest emerald
  primary_deep: "#183a29"      # Hero banner anchor
  primary_soft: "#e8efe6"      # Active nav pill & badges
  gold: "#b58939"              # JLPT N4 & Pro crown accents
  border: "#e4dfd1"            # Soft paper hairline
```

---

## 3. Typography & Japanese Furigana
- **Fonts**: `Be Vietnam Pro` (`--font-be-vietnam`, weights 400/500/600/700) paired with `Noto Sans JP` (`--font-noto-sans-jp`, weights 400/500/700).
- **Furigana (`<ruby>` / `<rt>`)**:
  - `ruby-position: over`
  - `<rt>` size `0.58em`, color `#626b63`, `user-select: none` so copying Japanese sentences stays clean.
- **Scale**:
  - Hero H1/H2: `text-2xl sm:text-[34px] font-bold tracking-tight`
  - Section Title: `text-base sm:text-xl font-bold`
  - Card Title: `text-sm sm:text-base font-bold`
  - Body / Examples: `text-xs sm:text-sm`

---

## 4. Layout, Elevation & Motion
- **Shell**:
  - Desktop (`lg:`+): Fixed `w-[68px]` collapsed rail expanding to `w-62` on mouse hover (`shadow-[16px_0_40px_-10px_rgba(24,58,41,0.16)]`), frosted header `h-16 backdrop-blur-xl`.
  - Mobile (`< lg`): Sticky header `h-14`, 5-item bottom navigation dock, collapsible drawer.
- **Cards**: `rounded-2xl border border-[#e4dfd1]/90 bg-white/95 shadow-[0_8px_28px_-14px_rgba(24,58,41,0.12)]`.
- **Buttons**: Tactile press (`active:scale-[0.98]`), emerald gradient on `default`, `rounded-xl`.
- **Animations**: GPU-only (`transform`, `opacity`), fast `180–240ms cubic-bezier(0.22, 1, 0.36, 1)`, strictly respecting `@media (prefers-reduced-motion: reduce)`.

