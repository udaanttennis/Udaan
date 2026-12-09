# Project Requirements Specification — Udaan Table Tennis Club Portal

**Document Version:** 1.1  
**Date:** 2026-12-08  
**Reference Design:** [Udaan Table Tennis Club Homepage.png](file:///d:/MYProjects/Udaan/Documents/Udaan%20Table%20Tennis%20Club%20Homepage.png)  
**Target Architecture:** Static Public Website (HTML5, CSS3, JavaScript / jQuery — No Frontend/Backend Frameworks, No Database)

---

## 1. Project Overview

**Udaan Table Tennis Club (उड़ान Table Tennis Club)** is a public-facing informational and lead-generation web portal for a table tennis academy located in Sehore, Madhya Pradesh. The portal enables prospective students, parents, and table tennis enthusiasts to:

1. Learn about the academy, its mission, training philosophy, programs, and facilities.
2. Switch seamlessly between **English** and **Hindi (हिंदी)** interfaces.
3. View the club's contact details (mobile, email, full postal address) and exact location via an interactive **Google Map**.
4. **Book a Free Trial** session directly from the portal without requiring user accounts, a backend server, or a database.

---

## 2. Brand & Business Details (Extracted from Reference Design)

| Field | Value Extracted from Design |
| :--- | :--- |
| **Club Name (Bilingual)** | उड़ान Table Tennis Club / Udaan Table Tennis Club |
| **Tagline** | Train / Improve / Compete / Achieve |
| **Hero Subtitle** | A dedicated Table Tennis Academy for budding and competitive players. |
| **About Summary** | Udaan Table Tennis Club is a professionally managed academy committed to developing table tennis skills at all levels. We provide structured coaching, modern training facilities, and a supportive environment for beginners, school players and aspiring competitive athletes. |
| **Core Value Pillars (5 Cards)** | 1. Professional Coaching<br>2. Skill Development<br>3. Tournament Preparation<br>4. All Age Groups<br>5. Safe & Friendly Environment |
| **Mobile Number** | `7879469811` |
| **Email Address** | `udaan.ttennis@gmail.com` |
| **Full Postal Address** | Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh (PIN 466001) |
| **Exact Map Coordinates** | `23.196911173094072, 77.1057932054133` |
| **Club Timings & Trial Slots** | Saturday & Sunday, `11:00 AM to 7:00 PM` (Weekend sessions) |
| **Map Landmark Context** | Anjani Dham Phase-1, Sherpur, near SH-18, Sehore, MP |

---

## 3. Scope & Constraints

- **Public Access Only:** No login, signup, authentication, or admin dashboard.
- **No Database / No Backend Server:** All club content is static or driven by local JSON/JS configuration files.
- **No Frontend/Backend Frameworks:** Built strictly with semantic HTML5, CSS3, and Vanilla JavaScript / jQuery.
- **Source Code Directory:** All portal source code (HTML, CSS, JavaScript/jQuery, images, icons, SEO files) must reside strictly inside `d:\MYProjects\Udaan\Source`.
- **Responsive & Mobile-First:** Must work cleanly on smartphones (majority of local traffic), tablets, and desktops.

---

## 4. Functional Requirements

### FR-1: Navigation & Header
- **FR-1.1:** Display the **उड़ान Table Tennis Club** logo (player silhouette + Devanagari/English title + laurel crest) on the top-left, linking back to Home/top.
- **FR-1.2:** Provide top-level navigation links shown in the design:
  - `Home` (active highlight state)
  - `Training Programs`
  - `Facilities`
  - *(Recommended additions in Section 6: `About`, `Contact`, `Book Trial`)*
- **FR-1.3:** Provide a **Language Switcher (`हिंदी` | `English`)** in the header that dynamically translates all visible UI copy across the portal and persists the user's choice in `localStorage`.

### FR-2: Hero Banner
- **FR-2.1:** Display `"WELCOME TO"`, `"उड़ान Table Tennis Club"`, the 4-part tagline (`Train / Improve / Compete / Achieve`), and the introductory subtitle over the hero visual.
- **FR-2.2:** Include a prominent primary CTA button **`Book Free Trial →`** that opens the Free Trial Booking modal/section.

### FR-3: About the Academy & Key Highlights
- **FR-3.1:** Display an academy feature photograph alongside the `"About the Academy"` narrative.
- **FR-3.2:** Render the 5 highlight cards with icons and labels:
  - Professional Coaching
  - Skill Development
  - Tournament Preparation
  - All Age Groups
  - Safe & Friendly Environment

### FR-4: Training Programs & Facilities (Linked from Top Navigation)
- **FR-4.1:** Clicking **`Training Programs`** in the header must navigate to either a dedicated section on the page (single-page anchor) or a dedicated `programs.html` page detailing batches/programs. *(Status: Detailed program content will be provided later by the club owner; build a clean "Coming Soon / Contact for Weekend Batch Details" or structured extensible placeholder ready to populate.)*
- **FR-4.2:** Clicking **`Facilities`** in the header must navigate to either a dedicated section or `facilities.html` showcasing club facilities. *(Status: Detailed facilities content will be provided later by the club owner; build an extensible placeholder section/page ready for future updates.)*

### FR-5: Contact Details ("Get in Touch")
- **FR-5.1:** Display clickable contact actions and operating hours:
  - **Mobile:** `7879469811` linked via `tel:+917879469811` (and optional WhatsApp quick-chat link).
  - **Email:** `udaan.ttennis@gmail.com` linked via `mailto:udaan.ttennis@gmail.com`.
  - **Address:** `Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001` linked to Google Maps directions (`23.196911173094072, 77.1057932054133`).
  - **Club Timings:** `Saturday & Sunday: 11:00 AM – 7:00 PM`.

### FR-6: Book Free Trial (Database-Free Workflow)
- **FR-6.1:** Both the Hero CTA (`Book Free Trial →`) and the Get-in-Touch CTA (`Book Free Trial`) must open the **Free Trial Booking Form** (modal popup or inline expandable card).
- **FR-6.2:** Collect essential visitor details with client-side validation:
  - Player Full Name (required)
  - Mobile / WhatsApp Number (required, 10-digit Indian phone validation)
  - Age / Age Group (required, e.g., Under 10, 10–15, 16–25, Adult 25+)
  - Experience Level (Beginner / Intermediate / Competitive)
  - Preferred Trial Date (required; restricted/validated to **Saturday or Sunday** only, matching club operating days)
  - Preferred Time Slot (within **11:00 AM – 7:00 PM**, e.g., `11:00 AM – 1:00 PM`, `1:00 PM – 3:00 PM`, `3:00 PM – 5:00 PM`, `5:00 PM – 7:00 PM`)
  - Optional Notes / Parent Name (for junior players)
- **FR-6.3:** Because there is **no backend or database**, submission must deliver the booking request reliably via one (or a combination) of:
  1. **Primary (Recommended for India/Local Clubs):** Generate a pre-formatted **WhatsApp message** (`https://wa.me/917879469811?text=...`) so the user sends the trial booking directly to the coach's phone with 1 tap, **OR**
  2. **Silent Email/Webhook Fallback:** Submit asynchronously via AJAX/jQuery to a free static-form endpoint (e.g., Web3Forms / Formspree / Google Apps Script connected to a Google Sheet) that emails `udaan.ttennis@gmail.com`, plus a `mailto:` fallback if offline.
- **FR-6.4:** Show an immediate on-screen confirmation state with booking summary and club address/phone.

### FR-7: Apply for Table Tennis Coach (Database-Free Workflow)
- **FR-7.1:** Provide an **`Apply for Table Tennis Coach`** CTA (secondary CTA in Hero, Get-in-Touch callout, About, and Contact pages) that opens the Coach Application modal (`#coachModal`) or navigates to `index.html#apply-coach`.
- **FR-7.2:** Collect applicant details with client-side validation:
  - Coach Full Name (required, min 2 characters)
  - Mobile / WhatsApp Number (required, 10-digit Indian phone validation)
  - Email Address (required, valid email format)
  - City / Location (required)
  - Coaching / Playing Experience (`< 1 Year`, `1 – 3 Years`, `3 – 5 Years`, `5+ Years`)
  - Highest Playing / Coaching Level (`District`, `State`, `National / University`, `NIS / Certified Coach`)
  - Preferred Availability (`Weekends (Sat & Sun)`, `Weekdays`, `Flexible / Both`)
  - Optional Certifications / Achievements / Bio
- **FR-7.3:** Deliver applications without a database using the same Web3Forms AJAX email relay (`udaan.ttennis@gmail.com`) + `botcheck` honeypot + XSS-safe confirmation summary (`textContent`) + WhatsApp (`7879469811`) & `mailto:` fallback links.

### FR-8: Google Map & Footer
- **FR-7.1:** Embed an interactive **Google Maps** widget in the footer (and/or Contact section) pinned directly to coordinates `23.196911173094072, 77.1057932054133` (**Udaan Table Tennis Club, Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001**).
- **FR-7.2:** Support the **fullscreen / expand map** icon button (`[ ]`) shown in the top-right of the map card (either toggling an enlarged map modal or opening Google Maps in a new tab).
- **FR-7.3:** Repeat the club logo, full address, and weekend operating hours in the footer for quick reference.

---

## 5. Non-Functional Requirements

- **NFR-1 Performance:** First Contentful Paint under 1.5s on 4G mobile; total page weight optimized (< 2 MB with compressed WebP/JPG images).
- **NFR-2 Compatibility:** Works on Chrome, Edge, Safari, and Firefox (last 2 major versions) and mobile viewports from `320px` width upward.
- **NFR-3 Accessibility:** Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), keyboard-navigable menus/modals, `alt` attributes on all photos, and WCAG AA color contrast.
- **NFR-4 SEO & Local Discovery:** Meta title/description, Open Graph tags, and Schema.org `SportsActivityLocation` JSON-LD for Sehore local search visibility.
- **NFR-5 Maintainability:** Bilingual text stored cleanly in a structured JSON/JS translation object so the owner can update timings, phone numbers, or text without editing layout code.

---

## 6. Identified Gaps & Actionable Suggestions

Reviewing the user prompt alongside the attached visual mockup reveals several important gaps that should be addressed before or during development:

### Content & Data Status & Remaining Gaps
1. **Address & Location — RESOLVED:**
   - Confirmed spelling: **`Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh (PIN 466001)`**.
   - Confirmed GPS coordinates: **`23.196911173094072, 77.1057932054133`**.
   - *(Note: The reference mockup image displays `"Anjani Dham Face-1 Sehore."` — the actual portal must use the corrected `"Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001"`.)*
2. **Training Programs & Facilities Content — PENDING (To Be Provided Later):**
   - The top navigation bar includes **`Training Programs`** and **`Facilities`**, and the owner will supply detailed content later.
   - *Implementation Approach:* Create clean, modular placeholder sections/pages (`Coming Soon` / structured preview cards + `"Book Free Trial"` or `"Call 7879469811 for Details"` CTA) so navigation links work cleanly at launch without dead links.
3. **Club Timings & Trial Slots — RESOLVED:**
   - Confirmed operating hours & trial slots: **Saturday and Sunday, 11:00 AM to 7:00 PM**.
   - *UX Requirement:* Highlight weekend-only availability in the "Get in Touch" section and validate the Trial Date input so users pick a Saturday or Sunday between `11:00 AM` and `7:00 PM`.
4. **Missing Coach Profile & Achievements (Optional Enhancement):**
   - Parents evaluating "Professional Coaching" and "Tournament Preparation" look for the head coach's name, qualifications (e.g., NIS certified / state-level player), and student achievements.
   - *Suggestion:* Add a compact Coach Spotlight or Gallery/Achievements strip below "About the Academy" when ready.
5. **Missing Legal / Footer Essentials:**
   - The footer lacks a copyright notice (`© 2026 Udaan Table Tennis Club`), social media links (Instagram/YouTube/Facebook/WhatsApp), and a quick privacy note for trial booking inquiries.

### Functional & UX Gaps
6. **How "Book Free Trial" Works Without a Database:**
   - Without a backend or database, a pure HTML form cannot store leads on a server.
   - *Suggestion:* Combine **Web3Forms / Formspree** (sends booking details directly to `udaan.ttennis@gmail.com` via jQuery `$.ajax`) **plus** an optional **"Send via WhatsApp"** button on confirmation so the coach immediately receives the lead on `7879469811`.
7. **Hindi (`हिंदी`) Translation Copy — Auto-Derived from English Copy:**
   - Because the `हिंदी | English` toggle is required and the owner requested Hindi text to be derived from the English copy, all headings, paragraphs, 5 cards, timings, navigation items, form labels, and validation messages must be authored cleanly in natural Hindi inside `i18n.js`.
8. **Navigation Link for "Contact Us" / Mobile Menu:**
   - On desktop, `Contact` is missing from the top nav bar (`Home`, `Training Programs`, `Facilities`), and on mobile screens the header will need a responsive hamburger menu to house navigation links and the language toggle cleanly.
9. **Interactive Map vs Static Map Thumbnail:**
   - The mockup shows a stylized static map preview with an expand icon. Using an actual **Google Maps Embed (`<iframe>`)** (with a clickable "Get Directions" / fullscreen overlay) ensures users get live zoom, pan, and one-tap navigation to Sehore.
10. **Duplicate Trial Booking Confirmation & Spam Protection:**
    - If using an email-forwarding service like Formspree/Web3Forms, add a simple honeypot hidden field and client-side rate limiting (`sessionStorage`) to prevent accidental double submissions.
