# Design System Specification: The Soft & Organic (Calm & Editorial)

> **Best Used For:** Productivity, reading, journaling, wellness, lifestyle & mindfulness apps

---

### AI Builder System Rule (IMPORTANT)
> **Design System Rule:** Do not use default Shadcn styles, generic Tailwind gray cards, or standard browser defaults. Strictly adhere to the typography, color tokens, spatial density, shadow, and border constraints provided below across every screen and component of the application you build.

---

### 1. Design Concept & Philosophy

- **Core Metaphor:** "Sunlit Linen Journal" — Calm, human-centered warmth inspired by fine editorial print, handmade ceramics, and natural daylight.
- **UX Principles:**
  1. Zero Pure Black: Replace harsh `#000000` with deep espresso charcoal (`#2C2825`) on warm alabaster paper (`#FAF8F5`) to eliminate glare.
  2. Editorial Typographic Pairing: Pair an expressive, dignified serif for headings with a friendly, ultra-legible humanist sans-serif for body text.
  3. Soft Organic Geometry: Favor generous border radii (`rounded-2xl` / `rounded-3xl`), pill buttons, and diffuse, barely-there warm shadows.

---

### 2. Color System & Semantic Tokens

- **Surface & Backgrounds:**
  - Base Canvas: `#FAF8F5` (HSL 36, 33%, 97%) — Warm Alabaster
  - Sidebar / Quiet Surface: `#F3EFEA` (HSL 33, 25%, 94%) — Warm Linen
  - Raised Card: `#FFFFFF` with soft warm shadow
  - Overlay: `rgba(44, 40, 37, 0.45)`
- **Brand Primary & Secondary:**
  - Brand Primary: `#5C7457` (HSL 110, 14%, 40%) — Muted Sage Green
  - Brand Secondary: `#C96A4B` (HSL 15, 54%, 54%) — Warm Terracotta
- **Semantic Signals:**
  - Success: `#E6ECE4` bg / `#3F543B` sage ink
  - Warning: `#F7E7DF` bg / `#9E4B30` terracotta ink
  - Destructive: `#F6E2E0` bg / `#A33D36` clay red ink
  - Info: `#E6ECF0` bg / `#425A6B` slate blue ink
- **Text Hierarchy:**
  - Primary Text: `#2C2825` (Deep Warm Charcoal)
  - Secondary Text: `#5E564F` (Warm Umber)
  - Muted Text: `#8C8278` (Stone Taupe)
  - Inverse Text: `#FAF8F5` on sage/terracotta fills
- **Contrast & Accessibility:**
  Deep charcoal `#2C2825` on `#FAF8F5` exceeds 13:1 contrast (WCAG AAA). Sage green `#5C7457` with `#FAF8F5` text achieves >5.1:1 (WCAG AA).

---

### 3. Typography & Scale

- **Font Families:**
  - Headings & Display: `Playfair Display` (or `Instrument Serif`)
  - Body & UI Controls: `DM Sans` (or `Plus Jakarta Sans`)
  - Subtle Dates / Meta: `IBM Plex Mono`
- **Type Scale Hierarchy:**
  - Display: `40px / 2.5rem`, Serif, Weight `600`, Tracking `-0.02em`, Line-height `1.15`
  - H1: `32px / 2rem`, Serif, Weight `600`, Line-height `1.2`
  - H2: `22px / 1.375rem`, Serif, Weight `600`, Line-height `1.28`
  - H3: `17px / 1.0625rem`, Serif, Weight `600`, Line-height `1.35`
  - Body: `14px / 0.875rem`, Sans, Weight `400`, Line-height `1.65`
  - Caption: `11px / 0.6875rem`, Weight `500`, Tracking `+0.03em`

---

### 4. Spatial System & Elevation

- **Grid & Base Unit:** 8px base unit. Balanced, unhurried 2-column or 3-column reading-friendly grids.
- **Component Spacing & Padding:** Card padding `24px` (`p-6`), generous vertical rhythm (`gap-5` to `gap-6`) for calm visual pacing.
- **Elevation & Depth:** Large radii (`24px` / `rounded-3xl` for cards, `16px` for inputs, `9999px` full pills for buttons). Hairline warm borders (`#EAE4DC`) and ultra-diffuse warm shadows (`0 10px 30px -8px rgba(44,40,37,0.06)`).

---

### 5. Signature UI Components (Universal Pattern Library)

Apply these core component patterns to whatever domain or product workflow you are building:

#### 1. Editorial Soft Card
- **Anatomical Layout:** Pure white `rounded-3xl` container on `#FAF8F5` canvas, hairline `#EAE4DC` border, serif title, generous inner padding.
- **State Behavior (Default / Hover / Active / Disabled):** Default: subtle diffuse shadow. Hover: gentle lift (`-1px`) with slightly warmer shadow. Active: sage border accent.
- **UX Impact:** Creates a serene, non-intimidating reading and reflection environment.

#### 2. Botanical Pill Button
- **Anatomical Layout:** Fully rounded (`rounded-full`) button in muted sage (`#5C7457`) or terracotta (`#C96A4B`) with warm cream text.
- **State Behavior (Default / Hover / Active / Disabled):** Default: soft sage shadow. Hover: slight brightness lift. Active: gentle scale `0.98`. Disabled: `#EAE4DC` with taupe text.
- **UX Impact:** Feels inviting and organic rather than corporate or mechanical.

#### 3. Tactile Linen Navigation Pill
- **Anatomical Layout:** Floating white pill inside a warm `#F3EFEA` sidebar rail.
- **State Behavior (Default / Hover / Active / Disabled):** Default: transparent with warm umber text. Hover: `#EFEAE2` tint. Active: crisp white pill with `#EAE4DC` hairline and soft shadow.
- **UX Impact:** Guides navigation gently without harsh color blocks.

---

### 6. Layout Architecture & Screen Flow Blueprint

- **Main Shell Structure:** Warm linen sidebar (`#F3EFEA`) paired with an alabaster main canvas (`#FAF8F5`). Every container has soft rounded corners and wide margins.
- **Key Screen Walkthrough:** 1. Serif headline greets the user with editorial calm. 2. Soft white metric cards present key info without visual noise. 3. Rounded list and quick-entry card encourage mindful workflow completion.

---

### Reference Inspiration & Boundary Rules

- **Reference Concept:** Kinfolk Magazine, Notion editorial templates, Day One, and Headspace.
- **What to Take from Reference:** Warm off-white backgrounds, serif-plus-sans pairing, muted earth tones, and large rounded corners.
- **What to Avoid / Differentiate:** Never use pure `#000000`, stark hospital `#FFFFFF` backgrounds, neon colors, or sharp 0px corners.
