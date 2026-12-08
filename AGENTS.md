# AGENTS.md — Workspace Instructions for Udaan Table Tennis Club

This file defines the standard operating rules for any AI coding agent working in the **Udaan Table Tennis Club** workspace (`d:\MYProjects\Udaan`).

---

## 1. Mandatory Source of Truth

Before planning, modifying, or writing any code or documentation, **ALWAYS read the canonical specification files in `d:\MYProjects\Udaan\.agents\Skills\`**:

1. `d:\MYProjects\Udaan\.agents\Skills\project-requirements.md` — Functional & non-functional requirements, confirmed club data, and open gaps.
2. `d:\MYProjects\Udaan\.agents\Skills\technical-specification.md` — Approved stack, file layout, Google Maps integration, i18n, and database-free booking workflow.
3. `d:\MYProjects\Udaan\.agents\Skills\ui-specification.md` — Brand colors, typography, section layouts, responsive rules, and modal design.
4. `d:\MYProjects\Udaan\project-context.md` — Current project state, pending items, and change history.

Also inspect the visual mockup at `d:\MYProjects\Udaan\Documents\Udaan Table Tennis Club Homepage.png` when building or updating UI components.

---

## 2. Mandatory Context Synchronization Rule

- **On EVERY update** (new requirements, content updates, bug fixes, UI tweaks, or new pages/features):
  1. Update `d:\MYProjects\Udaan\project-context.md` (status snapshot, open items, and a new dated entry in the **Update & Change Log**).
  2. If the change alters requirements, architecture, or UI design, update the corresponding `.md` file(s) inside `d:\MYProjects\Udaan\.agents\Skills\` so specifications never drift from the codebase.

---

## 3. Hard Architecture & Directory Constraints

- **Source Directory:** All website source code, styles, scripts, images, icons, and SEO files **MUST reside strictly inside `d:\MYProjects\Udaan\Source\`**. Do not place application source files outside `Source/`.
- **Tech Stack:** Build exclusively with **HTML5, CSS3, and Vanilla JavaScript / jQuery**.
- **Prohibited Technologies:**
  - **NO** frontend frameworks or CSS frameworks (no React, Vue, Angular, Svelte, Next.js, Tailwind CSS, Bootstrap).
  - **NO** backend frameworks or server runtimes (no Node/Express, PHP, Python/Django/Flask, Java).
  - **NO** database (must remain 100% static client-side files; persist only language preference in `localStorage`).

---

## 4. Verified Club Data (Override Mockup Typos)

Always use these verified details rather than any conflicting text in the mockup image:

- **Club Name:** उड़ान Table Tennis Club / Udaan Table Tennis Club
- **Mobile / WhatsApp:** `7879469811` (`+917879469811`)
- **Email:** `udaan.ttennis@gmail.com`
- **Address:** `Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh (PIN 466001)` *(Do NOT use `"Face-1"` from the mockup image)*
- **Google Map Coordinates:** `23.196911173094072, 77.1057932054133`
- **Club Timings & Trial Slots:** `Saturday and Sunday, 11:00 AM to 7:00 PM`

---

## 5. Implementation Standards

- **Bilingual (`English` / `हिंदी`):** All visible UI copy, navigation items, headings, cards, form labels, placeholders, and validation errors must support switching between English and Hindi via `data-i18n` attributes and `js/i18n.js`. Derive natural Hindi copy directly from the English strings.
- **Free Trial Booking (No-DB):** Validate inputs client-side (including 10-digit Indian mobile validation and weekend-only Saturday/Sunday date check for 11:00 AM–7:00 PM slots) and deliver bookings via WhatsApp deep link (`wa.me/917879469811`) and/or static email relay (`Web3Forms`/`Formspree`) with `mailto:` fallback.
- **Security & DOM Safety:** Never inject raw user input with `.html()` or `innerHTML`; always use `.text()` / `textContent` when displaying confirmation summaries. Add `rel="noopener noreferrer"` on external links.
- **Pending Content (`Training Programs` & `Facilities`):** Until the club owner supplies detailed content, keep those navigation targets functional using clean, extensible placeholder sections or pages.
