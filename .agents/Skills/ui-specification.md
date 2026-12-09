# UI / Visual Design Specification — Udaan Table Tennis Club Portal

**Document Version:** 1.2 (Mobile-First Architecture)  
**Date:** 2026-12-08  
**Reference Visual:** [Udaan Table Tennis Club Homepage.png](file:///d:/MYProjects/Udaan/Documents/Udaan%20Table%20Tennis%20Club%20Homepage.png)

---

## 1. Visual Identity & Mobile-First Design Philosophy

The portal conveys an **energetic, trustworthy, modern Indian sports academy** aesthetic. It combines deep athletic navy blue with high-contrast vibrant orange CTAs, clean white/ice-blue content surfaces, and dynamic sweeping wave dividers inspired by the arc of a ping-pong rally.

**Core Mobile-First Principle:**
- All CSS base styles are authored **mobile-first** (`320px+` smartphone viewport as the default baseline), then progressively enhanced upward for tablet (`min-width: 768px`) and desktop (`min-width: 1024px`).
- Every interactive control (buttons, nav links, language toggle, map expand icon, modal close button, time-slot pills) enforces a minimum **`44px × 44px` touch target**.
- Strict **`overflow-x: hidden`** guard on `html, body` with responsive media (`max-width: 100%; height: auto`) so zero horizontal scrolling occurs on any device.

---

## 2. Color Palette

| Role | Color Name | Hex / Gradient | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand Dark** | Deep Academy Navy | `#062356` → `#0D3B82` | Curved header, footer background, main headings (`About the Academy`, `Get in Touch`) |
| **Primary Accent / CTA** | Vibrant Rally Orange | `#FF7A00` → `#F25C05` | `Book Free Trial` buttons, active nav pill (`Home`), active language pill (`English`), icon fills, decorative underlines |
| **Secondary Wave Blue** | Dynamic Court Blue | `#0B5FD7` → `#147DF5` | Sweeping curved divider ribbon between Hero and About sections, footer wave accent |
| **Surface Light** | Pure White & Ice Tint | `#FFFFFF`, `#F4F8FD` | Page background, subtle gradient behind "Get in Touch" section |
| **Card Surface** | Soft Sky Card | `#F2F7FC` (border `#E1ECF7`) | 5 feature highlight cards (`Professional Coaching`, etc.) |
| **Body Text** | Charcoal Slate | `#2B3445` | Paragraph copy and contact details |
| **Muted Text / Dividers** | Cool Grey | `#D8E2EE` / `#64748B` | Vertical column separators, subtle player watermark (`rgba(20, 125, 245, 0.12)`) |
| **Text on Dark** | Crisp White | `#FFFFFF` | Header navigation links, footer club details |

---

## 3. Typography & Bilingual Font Pairing

- **Primary Latin Font:** `Poppins` (weights `400`, `500`, `600`, `700`, `800`) — clean geometric sports look; italicized bold (`700 italic` / `800 italic`) used for `"Table Tennis Club"` in hero and logo lockup.
- **Devanagari / Hindi Font:** `Noto Sans Devanagari` (weights `500`, `700`, `800`) — crisp rendering for **`उड़ान`**, `हिंदी`, and all translated Hindi content.

| Element | Fluid Size (`clamp` Mobile → Desktop) | Weight & Style | Color |
| :--- | :--- | :--- | :--- |
| **Hero Eyebrow (`WELCOME TO`)** | `clamp(12px, 3vw, 15px)` | `700`, uppercase, `letter-spacing: 1.5px`, flanked by thin `1.5px` orange horizontal rules | `#062356` |
| **Hero Brand Title (`उड़ान`)** | `clamp(38px, 8vw, 62px)` | `800`, slightly italicized/dynamic | `#062356` |
| **Hero Sub-Title (`Table Tennis Club`)** | `clamp(24px, 5vw, 42px)` | `800 italic` | `#062356` |
| **Tagline (`Train / Improve / Compete / Achieve`)** | `clamp(14px, 3.2vw, 20px)` | `700 italic`, slashes `/` in `#FF7A00` | `#111827` |
| **Section Headings (`About the Academy`, `Get in Touch`)** | `clamp(22px, 4vw, 32px)` | `700`, paired with `48px × 3px` orange bottom accent bar | `#062356` |
| **Body Paragraphs** | `15px` (mobile) → `16px` (desktop) | `400`, line-height `1.6` | `#2B3445` |
| **Form Inputs (`input`, `select`)** | `16px` minimum | `400` *(prevents iOS Safari auto-zoom on focus)* | `#111827` |
| **Card Labels (5 Highlights)** | `13px–14px` | `600`, centered | `#062356` |
| **Buttons (`Book Free Trial`)** | `15px–18px` | `700`, white text, min height `44px` | `#FFFFFF` |

---

## 4. Mobile-First Layout Grid & Section Breakdown

- **Base Container (Mobile):** `width: 100%`, `padding: 0 16px`; widens to `padding: 0 24px` (`>= 768px`) and `max-width: 1200px` centered (`>= 1024px`).
- **Full-Bleed Bands:** Header, Hero background, dual-wave dividers, Get-in-Touch background wash, and Footer span `100%` viewport width.

### Section 1: Curved Top Navigation Header
- **Mobile Default (`< 1024px`):**
  - Compact navy header (`min-height: 64px`) with scaled club logo on left (`max-height: 44px`), persistent **`हिंदी | English`** toggle pill on right, and a **`44px × 44px` hamburger menu button** (`aria-expanded`, `aria-controls`).
  - Clicking hamburger opens a full-width navy slide-down drawer containing stacked `48px`-tall links (`Home`, `Training Programs`, `Facilities`, `Contact`, and `Book Free Trial`).
- **Desktop (`>= 1024px`):**
  - Deep navy bar (`~84px` height) with subtle downward-curving bottom edge and thin white/orange swoosh highlight on the left.
  - **Left Slot:** Club logo lockup (`उड़ान Table Tennis Club` + player mark + crest).
  - **Center-Right Slot:** Horizontal nav items (`gap: 20px`): `Home` (orange rounded pill `#FF7A00` → `#F25C05`), `Training Programs`, `Facilities`, `Contact`.
  - **Far-Right Slot:** Vertical `1px` separator + **Language Toggle Pill** (`हिंदी` | `English`).

### Section 2: Hero Banner
- **Mobile Default (`< 768px`):**
  - Single-column stacked layout: crisp `hero-tt-rackets.png` showcase banner/background with a clean soft white/ice gradient scrim so hero text (`WELCOME TO`, `उड़ान Table Tennis Club`, tagline, subtitle) maintains high readability (`>= 4.5:1` contrast) and full-width thumb-friendly **`Book Free Trial →`** CTA button (`min-height: 48px`).
- **Tablet / Desktop (`>= 768px` / `>= 1024px`):**
  - Asymmetric 2-zone composition (`min-height: 440px` on desktop) with text stack (`max-width: 520px`) on left and rackets/ball photography (`hero-tt-rackets.png`) blended seamlessly on the right.
- **Bottom Edge:** Overlapping SVG double-wave divider (top thin orange curve + larger royal blue curve sweeping upward into white).

### Section 3: About the Academy
- **Mobile Default (`< 768px`):**
  - Single-column stack (`gap: 20px`): full-width `about-tt-table.png` (`border-radius: 14px`) on top, followed by `"About the Academy"` heading, paragraph, and **5 Feature Cards in a `2-column` grid** (`grid-template-columns: repeat(2, 1fr); gap: 10px`), with the 5th card (`Safe & Friendly Environment`) spanning both columns (`grid-column: 1 / -1`) centered cleanly.
- **Tablet (`>= 768px`):**
  - `3 + 2` or `5-column` card grid; side-by-side layout starts tightening (`40% | 1fr`).
- **Desktop (`>= 1024px`):**
  - 2-column CSS Grid (`grid-template-columns: 42% 1fr`, `gap: 36px`) with **5 Feature Cards Row** (`grid-template-columns: repeat(5, 1fr); gap: 12px`):
    1. `Professional Coaching`
    2. `Skill Development`
    3. `Tournament Preparation`
    4. `All Age Groups`
    5. `Safe & Friendly Environment`
  - Hover/tap micro-interaction: gentle `translateY(-4px)` lift and subtle border highlight.

### Section 4: Get in Touch & Book Free Trial Band
- **Background:** Soft off-white/ice-blue wash (`linear-gradient(180deg, #FFFFFF 0%, #F4F8FD 100%)`) with subtle player silhouette watermark (`player-watermark.png`, hidden or subtly faded behind content on small screens so text stays legible).
- **Mobile Default (`< 768px`):**
  - Single-column stack (`gap: 24px`): `"Get in Touch"` contact rows (full-width tap targets for `tel:+917879469811`, `mailto:udaan.ttennis@gmail.com`, Google Maps address link, and weekend timings) separated by a `1px` **horizontal** divider, followed by a full-width centered **`Book Free Trial`** CTA button (`min-height: 50px`) and helper text.
- **Desktop (`>= 768px` / `>= 1024px`):**
  - 2-column split separated by a centered **vertical** divider (`1px solid #CFD9E6`):
    - **Left Column (`Get in Touch`):** Heading + short orange underline accent + 4 stacked contact rows (`Mobile: 7879469811`, `Email: udaan.ttennis@gmail.com`, `Address: Anjani Dham Phase-1, Sherpur, Sehore, MP (466001)`, `Timings: Saturday & Sunday, 11:00 AM – 7:00 PM`).
    - **Right Column (Trial CTA):** Centered rounded orange CTA button (`Calendar icon + Book Free Trial`) + 2-line encouraging text.

### Section 5: Curved Footer & Google Map
- **Top Edge:** Sweeping navy wave with a bright blue and orange accent curl along the right edge.
- **Mobile Default (`< 768px`):**
  - Centered single-column stack (`gap: 20px`): Club Logo → Address & Weekend Timings (`border-top: 1px solid rgba(255,255,255,0.2)`) → Full-width interactive **Google Map Card** (`width: 100%; height: 210px`) with `44px × 44px` Expand `[ ]` button.
- **Desktop (`>= 1024px`):**
  - 3-column layout (`auto | 1fr | 320px`):
    1. **Left:** Club Logo + Crest.
    2. **Middle** (`border-left: 1px solid rgba(255,255,255,0.25)`): Orange pin + `Udaan Table Tennis Club`, `Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001`, `Open: Saturday & Sunday, 11:00 AM – 7:00 PM`.
    3. **Right:** **Interactive Google Map Card** (`~300px × 145px`, `border-radius: 12px`) pinned to `23.196911173094072, 77.1057932054133` with floating **Expand `[ ]` button** in top-right corner to launch fullscreen map modal.

---

## 5. Book Free Trial Modal UI (New Interactive Overlay)

Because the reference image shows two `Book Free Trial` triggers without showing the popup state, the modal UI must match the club's design language and work seamlessly with one-handed mobile use:
- **Overlay:** Dark navy backdrop `rgba(6, 35, 86, 0.72)` with `backdrop-filter: blur(4px)`.
- **Card (Mobile-First):**
  - On mobile (`< 768px`): `width: calc(100% - 24px)`, `max-height: 90dvh`, scrollable body (`overflow-y: auto`), bottom-sheet or centered safe padding so the virtual keyboard never hides the submit button.
  - On tablet/desktop (`>= 768px`): centered card (`max-width: 520px`, `border-radius: 16px`), navy top header bar (`Book Your Free Trial Session` + `44px × 44px` close `×` button) with thin orange bottom border.
- **Form Fields (All inputs `font-size: 16px`, `min-height: 44px`):**
  - Full Name (`input[type="text"]`)
  - Mobile / WhatsApp Number (`input[type="tel"]`, `inputmode="numeric"`, 10 digits)
  - Age Group (`select`: Under 10, 10–15, 16–25, Above 25)
  - Skill Level (`select`: Beginner, Intermediate, Competitive)
  - Preferred Date (`input[type="date"]` — Saturday & Sunday only, with large `44px` quick-select chips for upcoming Sat/Sun) & Preferred Slot (`11:00 AM – 1:00 PM`, `1:00 PM – 3:00 PM`, `3:00 PM – 5:00 PM`, `5:00 PM – 7:00 PM` 2×2 pill selector on mobile, 4-up/2×2 on desktop)
- **Submit Button:** Full-width orange gradient pill (`Confirm Free Trial →`, `min-height: 48px`).
- **Confirmation State:** Green checkmark badge, summary of entered details, and stacked/side-by-side quick action buttons (**"Send Booking on WhatsApp"** + **"Send via Email"** + **"Close"**).

### Apply for Table Tennis Coach Modal UI (`#coachModal`)
- Follows the exact same Mobile-First modal shell (`rgba(6,35,86,0.74)` backdrop, `max-width: 520px`, `92dvh` scrollable body, navy header with orange bottom border, `16px` zoom-safe fields, `44px+` tap targets).
- **Triggers:** Secondary `Apply for Table Tennis Coach` pill in Hero, Get-in-Touch callout divider, and About/Contact subpages (`#apply-coach`).
- **Fields:** Full Name, Mobile (`10` digits), Email, City, Experience (`select`), Highest Level (`select`), Preferred Availability (`3-pill` responsive grid), and optional Bio/Certifications (`textarea`), followed by XSS-safe summary & WhatsApp/Email actions.

---

## 6. Mobile-First Breakpoint Progression (`min-width`)

| Breakpoint | CSS Query | Layout Enhancements |
| :--- | :--- | :--- |
| **Mobile (Base Baseline)** | *(Default, `320px+`)* | Single-column flow, hamburger drawer + visible `हिंदी | English` pill, stacked hero with readable scrim + full-width CTA, `2-col` feature cards (5th card full width), horizontal divider in Contact, `100%`-width (`210px` tall) Map card, scrollable `90dvh` modal, `44px` touch targets everywhere. |
| **Small Tablet / Large Phone** | `@media (min-width: 600px)` | Feature cards switch to `3-column` or `2+3` balanced grid; contact CTA and quick-select chips align inline. |
| **Tablet** | `@media (min-width: 768px)` | About section moves to 2-column grid (`40% | 1fr`); Get-in-Touch switches to 2-column split with vertical divider; modal caps at `520px` centered; Footer places Logo + Address side-by-side above/beside Map. |
| **Desktop** | `@media (min-width: 1024px)` | Inline desktop navbar replaces hamburger drawer; Hero displays full asymmetric left-text + right-rackets spread (`min-height: 440px`); 5 feature cards display in a single `5-column` row; Footer renders full 3-column layout (`auto | 1fr | 320px`). |
| **Wide Desktop** | `@media (min-width: 1280px)` | Container locked at `1200px` centered with generous side breathing room. |

---

## 7. Interactive States & Micro-Interactions

- **Buttons:** Smooth `0.2s ease` hover darkening/lift (`transform: translateY(-2px)`) and visible `:focus-visible` outline (`2px solid #FF7A00`) for keyboard users.
- **Language Toggle:** Instant DOM text swap with subtle fade (`opacity` transition `150ms`) so switching between `English` and `हिंदी` feels polished.
- **Smooth Scrolling:** Clicking `Training Programs`, `Facilities`, or `Home` smoothly scrolls to the target section (when using single-page navigation) with offset padding for the sticky/curved header.
