# Local SEO Playbook, Checklists & Monthly Report Template
**Business:** उड़ान Table Tennis Club  
**Address:** Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh – 466001  
**Mobile / WhatsApp:** +91 7879469811  
**Email:** `udaan.ttennis@gmail.com`  
**Operating Hours:** Saturday & Sunday, 11:00 AM – 7:00 PM

---

## 1. Pre-Deployment Checklist (Required Owner Actions)

Before submitting to Google Search Console or going live:
1. **Replace Domain Placeholder (`https://REPLACE-WITH-YOUR-DOMAIN.com`):**
   - Update `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and JSON-LD URLs in:
     - `Source/index.html`
     - `Source/training-programs/index.html`
     - `Source/facilities/index.html`
     - `Source/about/index.html`
     - `Source/contact/index.html`
   - Update `Source/sitemap.xml` and `Source/robots.txt`.
2. **Activate Web3Forms Key:** Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `Source/js/trial-booking.js` with your verified key linked to `udaan.ttennis@gmail.com`.
3. **Verify Genuine Business Details:** When ready, supply detailed curriculum/batch fees for `/training-programs/`, real table/hall details and photos for `/facilities/`, and genuine social media URLs (to add `sameAs` in JSON-LD).

---

## 2. Google Search Console (GSC) Setup & Indexing Guide

> **Note:** Do not assume the website is indexed until verified inside GSC after live deployment.

1. **Verify Public Accessibility:** Ensure the live HTTPS domain returns HTTP `200 OK` on `/`, `/training-programs/`, `/facilities/`, `/about/`, `/contact/`, `/sitemap.xml`, and `/robots.txt`.
2. **Add Property in GSC:**
   - Open [Google Search Console](https://search.google.com/search-console).
   - Add your deployed domain as a **Domain property** (verified via DNS TXT record) or **URL-prefix property** (`https://your-domain.com/`).
3. **Submit Sitemap:**
   - Go to **Indexing → Sitemaps** and submit `https://your-domain.com/sitemap.xml`.
   - Confirm status shows `Success` and `5` discovered URLs.
4. **URL Inspection & Request Indexing:**
   - Paste your homepage URL into the top **URL Inspection** bar → check **Page is available to Google** → click **Request Indexing**.
   - Repeat for `/training-programs/`, `/facilities/`, `/about/`, and `/contact/`.
5. **Monitor Crawl & Mobile Usability:**
   - Review **Indexing → Pages** weekly for crawl errors, canonical warnings, or excluded URLs.
   - Review **Experience → Core Web Vitals** & **Mobile Usability** after traffic accrues.

---

## 3. Google Business Profile (GBP) Implementation Checklist

- [ ] **Claim / Create Profile:** Sign in at [Google Business Profile](https://www.google.com/business/) using `udaan.ttennis@gmail.com`.
- [ ] **Exact Business Name:** `उड़ान Table Tennis Club` (or `Udaan Table Tennis Club` matching signage — no keyword stuffing in the business name).
- [ ] **Primary Category:** Select the most accurate available category (e.g., `Table tennis club` or `Sports club` / `Sports school`), plus relevant secondary categories if applicable.
- [ ] **Exact Address & Pin:** `Anjani Dham Phase-1, Sherpur, Sehore, Madhya Pradesh 466001` pinned at `23.196911173094072, 77.1057932054133`.
- [ ] **Phone & Website:** `+91 7879469811` and your deployed website URL.
- [ ] **Opening Hours:** Set **Saturday: 11:00 AM – 7:00 PM**, **Sunday: 11:00 AM – 7:00 PM** (Monday–Friday: Closed, unless weekday batches open later).
- [ ] **Genuine Photos:** Upload real, clear photos of the academy entrance, table tennis tables, training hall, coaching sessions, and logo (never stock or misleading photos).
- [ ] **Authentic Updates:** Post genuine weekend trial announcements, camp updates, or student milestones.
- [ ] **Honest Reviews Policy:** Request genuine reviews from actual students and parents and reply professionally to every review. **Never** create fake reviews, duplicate profiles, or misleading pin locations.

---

## 4. Core Web Vitals & Performance Testing Checklist

Run [PageSpeed Insights](https://pagespeed.web.dev/) and Chrome Lighthouse (Mobile & Desktop) after deployment:
- [ ] **LCP (Largest Contentful Paint) < 2.5s:** Hero image (`hero-tt-rackets.png`) uses `fetchpriority="high"` without `loading="lazy"`; optionally convert PNG photos to compressed WebP for smaller transfer size.
- [ ] **INP (Interaction to Next Paint) < 200ms:** Zero heavy JS frameworks; lightweight event listeners.
- [ ] **CLS (Cumulative Layout Shift) < 0.1:** Explicit `width` and `height` attributes on images; `display=swap` on Google Fonts.
- [ ] **Contrast & Accessibility:** Verify Lighthouse Accessibility >= 95 and readable text sizes (`>= 15px` body, `16px` inputs).

---

## 5. SEO Monitoring & Monthly Report Template

### Ongoing Tracking Checklist
- **Google Search Console:** Clicks, Impressions, Average CTR, Average Position, Indexed Pages count, Top Sehore/Hindi Search Queries.
- **Google Business Profile:** Profile views, Search vs Maps views, Website clicks, Direction requests, Phone calls (`+91 7879469811`).
- **Lead Conversions:** Free Trial form submissions (`udaan.ttennis@gmail.com`) and WhatsApp enquiry volume.
- **Mobile Health:** Mobile PageSpeed score & zero broken links.

### Monthly SEO Report Template

| Metric | Previous Month | Current Month | Notes / Actions |
| :--- | :--- | :--- | :--- |
| **GSC Total Clicks** | — | — | |
| **GSC Total Impressions** | — | — | |
| **Average CTR (%)** | — | — | |
| **Average Position** | — | — | |
| **Indexed Pages (of 5)** | — | — | |
| **Top Local Queries** | — | — | e.g., `table tennis coaching in Sehore`, `table tennis academy Sehore` |
| **GBP Calls & Directions** | — | — | |
| **GBP Website Clicks** | — | — | |
| **New Genuine Reviews** | — | — | Total rating & responses completed |
| **Free Trial Enquiries** | — | — | Web3Forms emails + WhatsApp messages |
| **Mobile Lighthouse Score** | — | — | Performance / Accessibility / SEO |
