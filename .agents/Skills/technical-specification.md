# Technical Specification — Udaan Table Tennis Club Portal

**Document Version:** 1.0  
**Date:** 2026-12-08  
**Architecture Type:** 100% Static Client-Side Web Application (No Backend, No Database, No JS/CSS Frameworks)

---

## 1. Architecture Overview

The **Udaan Table Tennis Club** portal is designed as a zero-backend, zero-database, framework-free static website built on core web standards (**HTML5, CSS3, JavaScript ES6 / jQuery**). Every asset (HTML, stylesheets, scripts, images, SVG icons, and translation dictionaries) can be served directly from any static file host, CDN, or standard web server without server-side runtimes (no Node.js, PHP, Python, Java, or SQL/NoSQL database).

```text
+-------------------------------------------------------------------+
|                     Visitor Browser (Client)                      |
|                                                                   |
|  HTML5 Semantic Pages  <--->  Custom CSS3 (Grid / Flexbox / SVG)  |
|           ^                                                       |
|           | DOM Manipulation, Validation, Smooth Scroll, Modal     |
|           v                                                       |
|     jQuery 3.x + Vanilla JS  <--->  i18n.js (EN / HI Dictionary)  |
|                                                                   |
|  External Client-Side Integrations (Zero Backend):                |
|  1. Google Maps Embed iframe + Google Maps Directions Deep Link   |
|  2. Free Trial Delivery: WhatsApp Click-to-Chat (wa.me)           |
|     + Optional Static Form Relay (Web3Forms / Formspree)          |
|     + Fallback mailto:udaan.ttennis@gmail.com                      |
|  3. Browser localStorage (Language preference persistence)        |
+-------------------------------------------------------------------+
```

---

## 2. Approved Technology Stack

| Layer | Choice | Notes / Justification |
| :--- | :--- | :--- |
| **Markup** | **HTML5** | Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), ARIA attributes for modals/toggles. |
| **Styling** | **Pure CSS3** | CSS Custom Properties (`:root` variables), Flexbox, CSS Grid, `@media` queries, SVG wave dividers. **No Bootstrap / Tailwind.** |
| **Scripting** | **jQuery 3.7.x (slim or full) + Vanilla JS (ES6)** | Full jQuery (`3.7.1` minified via CDN with local fallback) if using `$.ajax` for form relay, smooth scrolling, modal transitions, and `data-i18n` DOM updates. |
| **Icons** | **Inline SVGs / Custom SVG Sprites** | Zero extra HTTP requests; crisp rendering for wave curves, racket icons, phone/mail/pin/calendar icons, and club crest. |
| **Typography** | **Google Fonts** | `Poppins` or `Montserrat` (English headings/body) paired with `Noto Sans Devanagari` (Hindi `उड़ान` & bilingual UI). |
| **Maps** | **Google Maps Embed API / Standard Embed `<iframe>`** | Free, zero-API-key standard Google Maps share-embed `<iframe>`, plus `https://maps.google.com/?q=...` for fullscreen/directions. |
| **Backend** | **None** | Strictly static files. |
| **Database** | **None** | Strictly stateless; user preferences stored in browser `localStorage` only. |

---

## 3. Mandatory Source Code Directory Structure (`d:\MYProjects\Udaan\Source\`)

All application source code and web assets must live strictly inside `d:\MYProjects\Udaan\Source\`:

```text
Source/
├── index.html                  # Primary landing page (Home, About, Local SEO, FAQ, Contact, Map)
├── training-programs/
│   └── index.html              # SEO-friendly /training-programs/ page
├── facilities/
│   └── index.html              # SEO-friendly /facilities/ page
├── about/
│   └── index.html              # SEO-friendly /about/ page
├── contact/
│   └── index.html              # SEO-friendly /contact/ page with embedded Google Map
├── css/
│   ├── variables.css           # Brand colors, fonts, spacing, shadows
│   ├── main.css                # Mobile-first base styles (320px+): header, hero, cards, footer, modal
│   └── responsive.css          # Progressive min-width breakpoints (600px, 768px, 1024px, 1280px)
├── js/
│   ├── i18n.js                 # English ("en") & Hindi ("hi") translation dictionary & switcher
│   ├── trial-booking.js        # Modal control, validation, Web3Forms AJAX, WhatsApp/mailto fallback
│   └── main.js                 # Mobile drawer, map expand modal, module initialization
├── assets/
│   ├── images/
│   │   ├── logo-udaan.png      # Full club header logo lockup
│   │   ├── logo-player-mark.png # Player silhouette + orange swoosh
│   │   ├── logo-crest.png      # Laurel wreath + 3 stars + crossed paddles crest
│   │   ├── hero-tt-rackets.png # Hero banner rackets & ball photo
│   │   ├── about-tt-table.png  # About section table, net & ball photo
│   │   └── player-watermark.png # Get-in-Touch background silhouette
│   └── icons/
│       ├── favicon.svg         # Brand SVG favicon
│       ├── icon-coaching.png   # Professional Coaching icon
│       ├── icon-skill.png      # Skill Development icon
│       ├── icon-tournament.png # Tournament Preparation icon
│       ├── icon-age-groups.png # All Age Groups icon
│       └── icon-safe-env.png   # Safe & Friendly Environment icon
└── robots.txt / sitemap.xml    # Static SEO files (using REPLACE-WITH-YOUR-DOMAIN placeholder)
```

*(Note: Whether `Training Programs` and `Facilities` are separate HTML files or single-page sections inside `index.html`, keeping shared header/footer markup consistent or keeping a single-page layout avoids HTML duplication in a framework-free setup.)*

---

## 4. Key Technical Implementations

### 4.1 Bilingual Engine (`en` / `hi`) Without a Framework
- Tag every translatable HTML element with `data-i18n="key.path"` (and `data-i18n-placeholder="..."` for inputs).
- Store all English and Hindi strings in a JS object inside `js/i18n.js`:
  ```javascript
  const TRANSLATIONS = {
    en: {
      nav_home: "Home",
      nav_programs: "Training Programs",
      nav_facilities: "Facilities",
      hero_welcome: "WELCOME TO",
      cta_book_trial: "Book Free Trial"
      // ...
    },
    hi: {
      nav_home: "होम",
      nav_programs: "प्रशिक्षण कार्यक्रम",
      nav_facilities: "सुविधाएं",
      hero_welcome: "आपका स्वागत है",
      cta_book_trial: "निःशुल्क ट्रायल बुक करें"
      // ...
    }
  };
  ```
- On clicking `हिंदी` or `English` in the header pill:
  1. Update active pill class.
  2. Set `<html lang="hi">` or `<html lang="en">`.
  3. Iterate `[data-i18n]` elements with jQuery (`$('[data-i18n]').each(...)`) and swap `.text()` / `.attr('placeholder')`.
  4. Save preference in `localStorage.setItem('udaan_lang', lang)` and restore on page load.

### 4.2 Free Trial Booking Without Backend or Database
Because there is no server or database, `js/trial-booking.js` will implement a **dual client-side delivery strategy**:

1. **Form Validation (jQuery / JS):**
   - Name: non-empty, min 2 characters.
   - Mobile Number: regex `/^[6-9]\d{9}$/` (valid 10-digit Indian mobile number).
   - Age Group & Experience Level: required select values.
   - Preferred Date: `min` attribute dynamically set to today (`YYYY-MM-DD`); JS validation checks `day === 0 || day === 6` (**Saturday or Sunday only**) and shows a clear bilingual error if a weekday is selected. Also offer quick-pick buttons for the **Next Upcoming Saturday** and **Next Upcoming Sunday**.
   - Session Slot: Time slots within **11:00 AM – 7:00 PM** (`11:00 AM – 1:00 PM`, `1:00 PM – 3:00 PM`, `3:00 PM – 5:00 PM`, `5:00 PM – 7:00 PM`).
2. **Delivery Option A — Static Email Relay (Recommended Primary):**
   - Post form data via `$.ajax()` (`POST`, JSON) to a zero-backend email relay such as **Web3Forms** (`https://api.web3forms.com/submit` using a public access key tied to `udaan.ttennis@gmail.com`) or **Formspree**.
   - Includes a hidden honeypot checkbox/input (`botcheck`) to block automated bots without CAPTCHA friction.
3. **Delivery Option B — Zero-Account WhatsApp Click-to-Chat (Guaranteed Offline/Zero-Service Fallback):**
   - Build a pre-filled WhatsApp URL:
     `https://wa.me/917879469811?text=Hello%20Udaan%20Table%20Tennis%20Club...`
   - After validation (or alongside email submission), present a one-click **"Confirm on WhatsApp"** action and an on-screen booking summary card.
   - Also provide a `mailto:udaan.ttennis@gmail.com?subject=...&body=...` fallback link if the AJAX request fails or the user lacks WhatsApp.

### 4.3 Google Map & Fullscreen Preview
- **Exact Club Coordinates:** `23.196911173094072, 77.1057932054133` (**Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001**).
- **Footer Embed Card:** Embed Google Maps using a clean `<iframe>` pointing to `https://maps.google.com/maps?q=23.196911173094072,77.1057932054133&z=16&output=embed` inside a rounded container (`border-radius: 12px; overflow: hidden`) with `loading="lazy"` and `referrerpolicy="no-referrer-when-downgrade"`.
- **Expand / Fullscreen Button (`[ ]` icon):**
  - Clicking the top-right expand button on the map card opens a **large Map Lightbox Modal** (90vw × 80vh) containing the interactive Google Map and a direct **"Open in Google Maps (Directions)"** external link (`https://www.google.com/maps/search/?api=1&query=23.196911173094072,77.1057932054133` with `target="_blank" rel="noopener noreferrer"`).

### 4.4 Mobile-First Navigation & Touch Behavior
- **Mobile-First Baseline (`main.css`):** Base styles render cleanly on `320px+` mobile screens with a collapsible slide-down hamburger menu (`aria-expanded`, `44px × 44px` tap target), persistent `हिंदी | English` pill toggle, `16px` minimum input sizes (no iOS auto-zoom), and `overflow-x: hidden`.
- **Progressive Enhancement (`responsive.css`):** Inline desktop navigation bar activates at `@media (min-width: 1024px)`.

---

## 5. SEO, Performance & Security Checklist

- **SEO Meta Tags:** Include `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image`), and `application/ld+json` (`SportsActivityLocation`) with club name, phone `+91-7879469811`, email `udaan.ttennis@gmail.com`, coordinates (`23.196911173094072, 77.1057932054133`), `openingHoursSpecification` (`Saturday, Sunday 11:00-19:00`), and `Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001`.
- **Image Optimization:** Serve `.webp` images with `.jpg`/`.png` fallbacks where needed; define explicit `width` and `height` attributes to eliminate Cumulative Layout Shift (CLS).
- **Security (Static Site Best Practices):**
  - Use `rel="noopener noreferrer"` on all external links (`wa.me`, Google Maps).
  - Never hardcode private API secrets in client-side JS (only public Web3Forms access key or public WhatsApp number).
  - Escape any user-entered text before rendering it inside the on-screen booking confirmation summary (use `.text()` in jQuery, never `.html()`).

---

## 6. Hosting & Deployment Options (Zero Backend)

Any of the following free or low-cost static hosting providers will run the portal out-of-the-box:
- **GitHub Pages** (free HTTPS, custom domain support)
- **Cloudflare Pages / Netlify / Vercel** (static asset deploy only, global CDN)
- **Standard cPanel / Shared Hosting** (drag-and-drop `Source/` contents into `public_html/`)
