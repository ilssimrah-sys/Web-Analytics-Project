# PulseCraft Digital — Web Analytics Demo Site (GA4 + GTM + GSC)

A clean, modern, 5-page (+ Thank-You conversion page) static website built specifically for live classroom demonstrations of **Google Analytics 4 (GA4)**, **Google Tag Manager (GTM)**, and **Google Search Console (GSC)**.

## Pages Included
1. `index.html` — Home (Hero CTAs, KPI dashboard graphic, PDF download banner, FAQ accordion, footer newsletter)
2. `services.html` — Services & Pricing (Monthly/Annual toggle, 3 Pricing Plan CTA buttons with `data-plan`, brochure PDF download)
3. `about.html` — About Us (Embedded YouTube video with `enablejsapi=1`, team section, outbound links)
4. `blog.html` — Insights & Long-Form Guide (Category filter tabs, reading progress bar, tall article for Scroll Depth tracking, mid-article CTA box for Element Visibility tracking)
5. `contact.html` — Contact & Lead Form (`#contact-form`, `mailto:`, `tel:`, WhatsApp outbound link)
6. `thank-you.html` — Conversion Confirmation Page (Includes `noindex, nofollow` meta tag — great for teaching SEO vs. conversion tracking!)
7. `robots.txt` & `sitemap.xml` — Ready for Google Search Console sitemap submission
8. `assets/PulseCraft-Analytics-Guide.pdf` — Real downloadable PDF for verifying GA4 `file_download` tracking

---

## Quick Setup Before Class (5 Minutes)

### Step 1: Host It Free (Netlify Drop / GitHub Pages / Vercel)
- Easiest option: Drag and drop the unzipped folder directly onto **app.netlify.com/drop** (or push to GitHub Pages).
- Once live, replace `https://yourdomain.com` in `sitemap.xml`, `robots.txt`, and canonical links with your live URL.

### Step 2: Add Google Tag Manager (GTM)
Search for `PASTE GTM HEAD CODE HERE` and `PASTE GTM BODY NOSCRIPT CODE HERE` across all 6 HTML files (`index.html`, `services.html`, `about.html`, `blog.html`, `contact.html`, `thank-you.html`) and paste your GTM container snippets.
*(In VS Code, you can use Find & Replace in Files — `Cmd+Shift+H` / `Ctrl+Shift+H` — to insert it into all 6 pages in 5 seconds!)*

### Step 3: Verify Google Search Console (GSC)
1. In GSC, add a **URL Prefix** property using your live URL.
2. Choose **HTML Tag** verification.
3. Paste the `<meta name="google-site-verification" ... />` tag into `index.html` where it says `PASTE GSC META TAG HERE`.
4. Republish, click **Verify**, then submit `sitemap.xml` under **Indexing → Sitemaps**.

---

## Classroom Tracking Demo Ideas Built Into This Site

| Tracking Concept | Where to Demo | Element / Trigger Target |
|---|---|---|
| **GA4 Page Views** | Navigate all pages | All Pages trigger (`page_view`) |
| **Button Click Tracking** | `index.html` / `services.html` | `#hero-cta-primary`, `#plan-starter`, `#plan-growth`, `#plan-enterprise` |
| **PDF File Download** | `index.html`, `services.html`, `blog.html`, Footer | Link ends with `.pdf` (`assets/PulseCraft-Analytics-Guide.pdf`) |
| **Scroll Depth (25/50/75/90%)** | `blog.html` | Page Path contains `blog.html` |
| **Element Visibility Trigger** | `blog.html` & Footer | `#blog-mid-cta` or `#newsletter-success` |
| **YouTube Video Tracking** | `about.html` | `#about-youtube-video` (`enablejsapi=1` already enabled) |
| **Outbound Link Clicks** | Footer, `about.html`, `contact.html` | Links to Google Analytics, GTM, GSC, LinkedIn, WhatsApp |
| **Phone & Email Clicks** | `contact.html` & Footer | Click URL starts with `tel:` or `mailto:` |
| **Lead Form Conversion (3 ways)** | `contact.html` → `thank-you.html` | 1) Page View on `/thank-you.html`, 2) GTM Form Submit on `#contact-form`, 3) Custom Event `contact_form_submitted` |
| **SEO `noindex` Teaching Point** | `thank-you.html` + `robots.txt` | Show why thank-you pages are excluded from GSC indexing |
