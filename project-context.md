# Project Context — Udaan Table Tennis Club Portal

> **IMPORTANT MAINTENANCE RULE:**  
> This document is the **living context log** for the **Udaan Table Tennis Club** project. It **MUST be updated on every project update** (requirement changes, content additions, bug fixes, or source code milestones).

---

## 1. Canonical Specification Source (Single Source of Truth)

All project requirements, technical stack rules, and UI specifications **MUST always be fetched from** `[d:\MYProjects\Udaan\.agents\Skills](file:///d:/MYProjects/Udaan/.agents/Skills)`:

| Document | Purpose | File Link |
| :--- | :--- | :--- |
| **Project Requirements** | Functional/non-functional requirements, club details, gaps & pending items | [project-requirements.md](file:///d:/MYProjects/Udaan/.agents/Skills/project-requirements.md) |
| **Technical Specification** | Static HTML5/CSS3/JS/jQuery architecture, i18n, map embed, no-DB booking flow | [technical-specification.md](file:///d:/MYProjects/Udaan/.agents/Skills/technical-specification.md) |
| **UI Specification** | Colors, typography, layout sections, responsive breakpoints, modal UI | [ui-specification.md](file:///d:/MYProjects/Udaan/.agents/Skills/ui-specification.md) |

### Reference Visual & Workspace Directories
- **Homepage Design Mockup:** [Udaan Table Tennis Club Homepage.png](file:///d:/MYProjects/Udaan/Documents/Udaan%20Table%20Tennis%20Club%20Homepage.png)
- **Source Code Root (Mandatory):** [d:\MYProjects\Udaan\Source](file:///d:/MYProjects/Udaan/Source) *(Mobile-First HTML5/CSS3/JS homepage, placeholder pages, assets, and SEO files built)*
- **Agent Rules File:** [AGENTS.md](file:///d:/MYProjects/Udaan/AGENTS.md)

---

## 2. Current Project Status Snapshot

- **Current Phase:** Mobile-First homepage (`index.html`), SEO directory pages (`/training-programs/`, `/facilities/`, `/about/`, `/contact/`), bilingual EN/HI switcher, Student Free Trial & Table Tennis Coach Application modals (Web3Forms + WhatsApp/`mailto:`), Google Map lightbox, and Local SEO schema/playbooks implemented inside `Source/` and `Documents/`.
- **Architecture Constraints:**
  - Public informational & trial-booking website only (no login/admin).
  - **Tech Stack:** Pure HTML5, CSS3, Vanilla JavaScript / jQuery only.
  - **Strict Exclusions:** No frontend framework, no backend framework/server, no database.
- **Confirmed Club Information:**
  - **Club Name:** उड़ान Table Tennis Club / Udaan Table Tennis Club
  - **Mobile:** `7879469811`
  - **Email:** `udaan.ttennis@gmail.com`
  - **Address:** `Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh (PIN 466001)` *(overrides `"Face-1"` typo in reference mockup)*
  - **GPS Coordinates:** `23.196911173094072, 77.1057932054133`
  - **Operating Hours & Trial Slots:** `Saturday & Sunday, 11:00 AM to 7:00 PM`
  - **Bilingual Support:** `English` and `हिंदी` (Hindi copy to be derived cleanly from English text).

---

## 3. Open / Pending Items

- **Training Programs Content:** Detailed program descriptions/batches to be provided later by the owner (SEO-friendly page live at `Source/training-programs/index.html`).
- **Facilities Content:** Detailed facilities list/photos to be provided later by the owner (SEO-friendly page live at `Source/facilities/index.html`).
- **Deployed Domain URL:** Live domain not yet configured; replace `https://REPLACE-WITH-YOUR-DOMAIN.com` in HTML canonicals/OG/JSON-LD, `Source/sitemap.xml`, and `Source/robots.txt` before GSC submission.
- **Web3Forms Access Key:** Web3Forms integration is implemented in `Source/js/trial-booking.js`; owner needs to replace `YOUR_WEB3FORMS_ACCESS_KEY` with a free key from `web3forms.com` (linked to `udaan.ttennis@gmail.com`) to activate automatic email delivery.
- **Social Profiles (`sameAs`):** Pending genuine social media URLs (not invented in JSON-LD).
- **Visual QA in Browser:** Optional live preview & interactive verification in browser when user is ready.

---

## 4. Update & Change Log

| Date | Summary of Update | Files Touched |
| :--- | :--- | :--- |
| **2026-12-08** | Created initial Project Requirements, Technical Specification, and UI Specification from prompt & homepage mockup analysis. | `project-requirements.md`, `technical-specification.md`, `ui-specification.md` |
| **2026-12-08** | Confirmed corrected address (`Anjani Dham Phase-1, Sherpur, Sehore, MP 466001`), exact coordinates (`23.196911173094072, 77.1057932054133`), weekend timings (`Sat–Sun, 11:00 AM – 7:00 PM`), pending status for Programs/Facilities, and auto-derived Hindi copy. | `project-requirements.md`, `technical-specification.md`, `ui-specification.md` |
| **2026-12-08** | Locked `d:\MYProjects\Udaan\Source` as mandatory source code directory; created `project-context.md` and `AGENTS.md`. | `project-requirements.md`, `technical-specification.md`, `project-context.md`, `AGENTS.md` |
| **2026-12-08** | Extracted logo, hero banner rackets photo, about table photo, player watermark, and 5 feature icons from homepage mockup into `Source/assets/images/` and `Source/assets/icons/`. | `Source/assets/images/*`, `Source/assets/icons/*`, `project-context.md` |
| **2026-12-08** | Updated UI and Technical specifications to enforce strict Mobile-First (`min-width`) responsive architecture, `44px` touch targets, `clamp()` fluid typography, and `16px` zoom-safe form inputs. | `ui-specification.md`, `technical-specification.md`, `project-context.md` |
| **2026-12-08** | Built complete Mobile-First static homepage (`index.html`), `programs.html` & `facilities.html` placeholders, CSS (`variables.css`, `main.css`, `responsive.css`), JS (`i18n.js`, `trial-booking.js`, `main.js`), and SEO files (`robots.txt`, `sitemap.xml`) in `Source/`. | `Source/*`, `project-context.md` |
| **2026-12-08** | Implemented Web3Forms automatic email relay with `botcheck` honeypot, loading state, bilingual confirmation/fallback messages, and WhatsApp/`mailto:` backup in `trial-booking.js`, `index.html`, and `i18n.js`. | `Source/index.html`, `Source/js/trial-booking.js`, `Source/js/i18n.js`, `Source/css/main.css`, `project-context.md` |
| **2026-12-08** | Replaced club email `Solanki1anil@gmail.com` with `udaan.ttennis@gmail.com` across `Source/`, `.agents/Skills/`, `AGENTS.md`, and `project-context.md`. | `Source/*`, `.agents/Skills/*`, `AGENTS.md`, `project-context.md` |
| **2026-12-08** | Implemented full Local & Technical SEO strategy: On-Page H1/H2/FAQ sections, `/training-programs/`, `/facilities/`, `/about/`, `/contact/` pages, SportsActivityLocation/Organization/WebSite/BreadcrumbList/FAQPage JSON-LD, Open Graph/Twitter/favicon, `sitemap.xml`, `robots.txt`, and `Documents/SEO-Strategy-and-Checklists.md`. | `Source/*`, `Documents/SEO-Strategy-and-Checklists.md`, `technical-specification.md`, `project-context.md` |
| **2026-12-09** | Added bilingual **Apply for Table Tennis Coach** modal (`#coachModal`), Hero/Contact/About/Contact-page CTAs (`#apply-coach`), and refactored shared Web3Forms + WhatsApp/`mailto:` submission helpers in `Source/js/trial-booking.js`. | `Source/index.html`, `Source/about/index.html`, `Source/contact/index.html`, `Source/css/*`, `Source/js/i18n.js`, `Source/js/trial-booking.js`, `.agents/Skills/*`, `project-context.md` |
