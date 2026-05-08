v# 🚀 IMPLEMENTATION PLAN — RestockTech Website

> **Stack:** Vanilla HTML, JavaScript (ES6+), Tailwind CSS (CDN)  
> **Design System:** PRD RestockTech — Light, Navy Blue corporate  
> **PRD Reference:** PRD-RestockTech.md  
> **Tanggal:** 7 Mei 2026  

---

## 📋 DAFTAR ISI

1. [Overview & Pendekatan](#1-overview--pendekatan)
2. [Struktur Folder](#2-struktur-folder)
3. [Phase 0 — Foundation & Setup](#3-phase-0--foundation--setup)
4. [Phase 1 — Core Layout & Navigation](#4-phase-1--core-layout--navigation)
5. [Phase 2 — Homepage](#5-phase-2--homepage)
6. [Phase 3 — Company Profile Pages](#6-phase-3--company-profile-pages)
7. [Phase 4 — Our Business Pages](#7-phase-4--our-business-pages)
8. [Phase 5 — Investor Relations Pages](#8-phase-5--investor-relations-pages)
9. [Phase 6 — ESG Pages](#9-phase-6--esg-pages)
10. [Phase 7 — Utility Pages (News, Career, Contact)](#10-phase-7--utility-pages)
11. [Phase 8 — Forms & Interactivity](#11-phase-8--forms--interactivity)
12. [Phase 9 — Multi-language Support](#12-phase-9--multi-language-support)
13. [Phase 10 — Polish, SEO & Performance](#13-phase-10--polish-seo--performance)
14. [Task Checklist](#14-task-checklist)
15. [Estimasi Waktu](#15-estimasi-waktu)

---

## 1. Overview & Pendekatan

### Strategi Implementasi
- **Static Site Approach** — Semua halaman adalah file `.html` statis tanpa build tool
- **Tailwind via CDN** — Menggunakan `<script src="https://cdn.tailwindcss.com">` + custom `tailwind.config` inline
- **Component-based via JS** — Komponen berulang (navbar, footer, cards) di-load via `fetch()` atau JS template literals
- **Design Adaptation** — Menggunakan color scheme asli dari PRD RestockTech: light/white background dengan Navy Blue sebagai primary accent, identitas brand konsisten dengan website restock.tech

### Design Token Mapping (Sesuai PRD RestockTech)

| Elemen | Value | Keterangan |
|--------|-------|------------|
| Background utama | White (`#FFFFFF`) | Page background, card surface |
| Section alt bg | Light Gray (`#F5F5F5`) | Section alternating background |
| Primary accent | Navy Blue (`#010947`) | CTA, buttons, links, focus, brand identity |
| Secondary accent | Black (`#000000`) | Headings, strong emphasis |
| Text utama | Grey (`#757575`) | Body text, paragraphs |
| Text dark | Black (`#000000`) | Headings, primary text |
| Text light | White (`#FFFFFF`) | Text on dark/navy backgrounds |
| Card surface | White (`#FFFFFF`) + shadow | Card backgrounds |
| Card border | Light Gray (`#E5E7EB`) | Card borders |
| Border radius | 15px | Cards (sesuai PRD) |
| Buttons | Rounded | Pill shape (9999px) |
| Font heading | Teko | Headings |
| Font body | Mulish | Body text, 16px base, line-height 1.5 |
| Font fallback | Roboto, Helvetica, Arial, sans-serif | Fallback fonts |

### Color Palette Final (PRD)

```
--color-bg:           #FFFFFF        /* White — page background */
--color-surface:      #FFFFFF        /* White — card surfaces */
--color-surface-alt:  #F5F5F5        /* Light Gray — section alt bg */
--color-surface-dark: #010947        /* Navy — dark sections, CTA areas */
--color-border:       #E5E7EB        /* Light gray card border */
--color-primary:      #010947        /* Navy Blue — primary accent, brand */
--color-secondary:    #000000        /* Black — secondary accent */
--color-text:         #757575        /* Grey — body text */
--color-text-dark:    #000000        /* Black — headings */
--color-text-light:   #FFFFFF        /* White — text on dark bg */
--color-text-muted:   #9CA3AF        /* Lighter grey — secondary text */
```

---

## 2. Struktur Folder

```
newRestock/
├── index.html                    # Homepage
├── tailwind.config.js            # Tailwind CDN custom config
├── css/
│   └── custom.css                # Custom styles beyond Tailwind
├── js/
│   ├── app.js                    # Global app logic (nav scroll, etc.)
│   ├── components/
│   │   ├── navbar.js             # Navbar component loader
│   │   ├── footer.js             # Footer component loader
│   │   ├── carousel.js           # Carousel/slider logic
│   │   ├── form.js               # Lead capture form logic
│   │   └── newsletter.js         # Newsletter subscription logic
│   └── utils/
│       ├── load-component.js     # fetch() helper for HTML partials
│       └── i18n.js               # Multi-language support
├── components/
│   ├── navbar.html               # Navbar partial
│   ├── footer.html               # Footer partial
│   ├── hero.html                 # Hero section partial
│   ├── product-card.html         # Reusable product card
│   ├── section-card.html         # Reusable section card
│   ├── stats-section.html        # Stats/numbers section
│   ├── cta-section.html          # CTA / contact form section
│   └── newsletter.html           # Newsletter partial
├── pages/
│   ├── profile/
│   │   ├── about.html
│   │   ├── company-history.html
│   │   ├── vision-mission-values.html
│   │   ├── corporate-structure.html
│   │   ├── organization-structure.html
│   │   ├── board-of-commissioners.html
│   │   ├── board-of-directors.html
│   │   └── articles-of-association.html
│   ├── business/
│   │   ├── supply-chain-solution.html
│   │   ├── it-solution.html
│   │   ├── p2p-lending.html
│   │   └── big-data-aggregator.html
│   ├── investor/
│   │   ├── shareholders.html
│   │   ├── financial-highlights.html
│   │   ├── financial-statement.html
│   │   ├── corporate-update.html
│   │   ├── annual-report.html
│   │   ├── prospectus.html
│   │   ├── supporting-professionals.html
│   │   ├── general-meeting.html
│   │   ├── shares-information.html
│   │   └── dividend-policy.html
│   ├── esg/
│   │   ├── environment.html
│   │   ├── csr-activities.html
│   │   ├── code-of-ethics.html
│   │   ├── boc-charter.html
│   │   ├── bod-charter.html
│   │   ├── audit-committee.html
│   │   ├── corporate-secretary.html
│   │   ├── internal-audit.html
│   │   ├── risk-management.html
│   │   ├── whistle-blowing-system.html
│   │   └── anti-corruption-policy.html
│   ├── news.html
│   ├── career.html
│   └── contact.html
├── assets/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero-bg.webp
│   │   ├── products/
│   │   │   ├── p2p-lending.svg
│   │   │   ├── it-solution.svg
│   │   │   ├── supply-chain.svg
│   │   │   └── big-data.svg
│   │   ├── team/
│   │   │   ├── commissioner-*.webp
│   │   │   └── director-*.webp
│   │   └── icons/
│   │       ├── growth-hacking.svg
│   │       ├── good-karma.svg
│   │       ├── learning-system.svg
│   │       └── connected-solution.svg
│   └── fonts/
│       └── (Inter Variable font files if self-hosted)
└── IMPLEMENTATION-PLAN.md        # This file
```

---

## 3. Phase 0 — Foundation & Setup

### 0.1 Base HTML Template
- [ ] Buat `index.html` sebagai template dasar dengan Tailwind CDN
- [ ] Konfigurasi `tailwind.config` inline (extend colors, fonts, spacing)
- [ ] Setup Google Fonts: **Mulish** (body) + **Teko** (heading) sesuai PRD
- [ ] Buat `css/custom.css` untuk style yang tidak bisa dicapai Tailwind saja (animation, gradient kompleks, OpenType features)

### 0.2 Tailwind Config
```js
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'bg-main': '#FFFFFF',
        'bg-alt': '#F5F5F5',
        surface: '#FFFFFF',
        'surface-dark': '#010947',
        'card-border': '#E5E7EB',
        primary: '#010947',       /* Navy Blue — brand */
        secondary: '#000000',     /* Black */
        accent: '#010947',        /* Navy Blue — CTA, focus */
        'text-body': '#757575',   /* Grey — body text */
        'text-heading': '#000000',/* Black — headings */
        'text-light': '#FFFFFF',  /* White — on dark bg */
        'text-muted': '#9CA3AF',  /* Lighter grey */
      },
      fontFamily: {
        heading: ['Teko', 'Roboto', 'sans-serif'],
        body: ['Mulish', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        card: '15px',
        featured: '12px',
        pill: '9999px',
      },
    },
  },
}
```

### 0.3 JS Utilities
- [ ] `js/utils/load-component.js` — Helper `fetch()` untuk load HTML partial ke `#navbar`, `#footer` dll
- [ ] `js/app.js` — Init script: load components, attach scroll listeners, dll

### 0.4 Design Assets
- [ ] Logo RestockTech (SVG, white version untuk dark bg)
- [ ] Placeholder icons untuk 4 products (SVG)
- [ ] Placeholder icons untuk 4 methodology pillars (SVG)
- [ ] Placeholder team photos (webp, dark bg compatible)

---

## 4. Phase 1 — Core Layout & Navigation

### 1.1 Navbar (`components/navbar.html` + `js/components/navbar.js`)
- [ ] **Desktop**: Logo kiri → Nav links tengah → CTA button kanan
- [ ] Nav links: Home, Profile (dropdown), Our Business (dropdown), Investor (dropdown), ESG (dropdown), News, Career, Contact
- [ ] **Sticky behavior**: transparan di awal, berubah ke `bg-surface-high (#102620)` saat scroll > 50px
- [ ] **Mobile**: Hamburger menu → full-screen dark overlay
- [ ] **Dropdown**: Dark surface dengan border `#1E2C31`, hover neon green accent
- [ ] **Language switcher**: EN | ID toggle di navbar

### 1.2 Footer (`components/footer.html`)
- [ ] **4-column layout**: Company Info | Quick Links | Investor Relations | Contact
- [ ] Background: `bg-surface-high (#102620)` dengan border-top `#1E2C31`
- [ ] Social media links: LinkedIn, Instagram
- [ ] Copyright notice + legal links
- [ ] Newsletter subscribe form (email input + button)

### 1.3 Global Page Wrapper
- [ ] Setiap halaman: `<html class="bg-void text-white font-sans">`
- [ ] Skip to content link (accessibility)
- [ ] Semantic HTML5: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- [ ] Meta tags dasar: charset, viewport, description, OG tags

---

## 5. Phase 2 — Homepage

### Section-by-section breakdown:

### 5.1 Hero Banner
- [ ] **Layout**: Full-width, centered text, dark gradient background
- [ ] **Content**: 
  - Tagline: *"We are SME-focused financial and technology partner..."*
  - Subtitle: Penjelasan singkat ekosistem RestockTech
  - 2 CTA buttons: "Learn More" (white filled pill) + "Our Business" (ghost pill)
- [ ] **Style**: 
  - Background: radial gradient `bg-surface-high` center → `bg-void` edge
  - Heading: `text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight`
  - Subtitle: `text-lg text-muted`
- [ ] **Responsive**: 96px → 70px → 48px heading size

### 5.2 "How We Did It" — Methodology Carousel
- [ ] **Layout**: 4 slide carousel
- [ ] **Slides**: GrowthHacking, GoodKarma, LearningSystem, ConnectedSolution
- [ ] **Setiap slide**:
  - Icon/illustration (kiri/atas)
  - Title (Teko/Inter bold)
  - Description text
  - Progress indicator dots
- [ ] **Implementasi**: Custom vanilla JS carousel (touch-enabled, auto-play, swipe)
- [ ] **Style**: Dark forest background, cards dengan border `#1E2C31`, neon green accent untuk active dot

### 5.3 "Why We Do It" Section
- [ ] **Layout**: 2-column (image kiri + bullet points kanan) → stack di mobile
- [ ] **Content**: 4 alasan utama dari PRD Problem Statement
- [ ] **Style**: `bg-surface-alt`, bullet points dengan neon green bullet icon

### 5.4 Products Grid
- [ ] **Layout**: Grid 4 kolom (2x2 di tablet, 1 kolom di mobile)
- [ ] **4 Product Cards**:
  - P2P Lending — icon + title + short description + "Learn more →"
  - IT Solution — icon + title + short description + "Learn more →"
  - Supply Chain Solution — icon + title + short description + "Learn more →"
  - Big Data Aggregator — icon + title + short description + "Learn more →"
- [ ] **Card Style**: 
  - `bg-surface` + `border border-card-border`
  - `rounded-card` (8px)
  - Multi-layer shadow: ring + 2px/4px/8px blur
  - Hover: shadow expand + slight scale `transform scale(1.02)`
  - Neon green accent untuk "Learn more →" link

### 5.5 Stats/Trust Section
- [ ] **Layout**: Horizontal row of stats, centered
- [ ] **Content**: Key numbers (total UMKM funded, loan disbursed, dll)
- [ ] **Style**: `bg-surface-alt`, numbers besar `text-6xl font-bold text-white`, labels `text-muted`

### 5.6 CTA / Lead Capture Form Section
- [ ] **Layout**: 2-column (text CTA kiri + form kanan)
- [ ] **Form fields** (sesuai PRD):
  - First Name (text)
  - Business Name (text)
  - Industry/Location (text, placeholder: "FMCG, Fashion, Skincare, etc")
  - Email (email)
  - Phone (tel)
  - Sales Channel (select: B2B / B2C / B2B, B2C)
  - Business Needs (textarea, optional)
  - Social Media Links (textarea, optional)
- [ ] **Style**: Dark card, inputs `bg-surface-alt border-card-border focus:ring-accent`, submit button white pill
- [ ] **Behavior**: AJAX submit → success toast/message

---

## 6. Phase 3 — Company Profile Pages

### Template: `page-template.html` (base untuk semua sub-pages)

### 6.1 About Us (`pages/profile/about.html`)
- [ ] Hero section kecil: title + breadcrumb
- [ ] Overview perusahaan
- [ ] Ecosystem diagram (4 modules)
- [ ] Company info card (nama legal, HQ, dll dari PRD §9)

### 6.2 Company History (`pages/profile/company-history.html`)
- [ ] Timeline vertical layout
- [ ] Milestone cards dengan year badge
- [ ] Dark card styling

### 6.3 Vision, Mission & Values (`pages/profile/vision-mission-values.html`)
- [ ] 3 section cards: Vision | Mission | Values
- [ ] Icon per section
- [ ] Card grid layout

### 6.4 Corporate Structure (`pages/profile/corporate-structure.html`)
- [ ] Org chart visual (CSS grid/flexbox tree)
- [ ] Dark themed boxes connected by lines

### 6.5 Organization Structure (`pages/profile/organization-structure.html`)
- [ ] Similar tree layout
- [ ] Department/team boxes

### 6.6 Board of Commissioners (`pages/profile/board-of-commissioners.html`)
- [ ] Grid of team member cards
- [ ] Card: Photo (dark bg compatible) + Name + Title + Short bio
- [ ] Hover effect: neon green border glow

### 6.7 Board of Directors (`pages/profile/board-of-directors.html`)
- [ ] Same pattern as Commissioners

### 6.8 Articles of Association (`pages/profile/articles-of-association.html`)
- [ ] Text-heavy page, clean typography
- [ ] Collapsible sections (accordion via JS)

---

## 7. Phase 4 — Our Business Pages

### Template: Product page template with hero + features + CTA

### 7.1 P2P Lending (`pages/business/p2p-lending.html`)
- [ ] Hero: Icon + "P2P Lending" title + tagline
- [ ] Features: Inventory Financing detail cards
- [ ] How it works: Step-by-step (numbered cards)
- [ ] Target market info
- [ ] CTA: "Apply Now" → lead capture form

### 7.2 IT Solution (`pages/business/it-solution.html`)
- [ ] Same template structure
- [ ] E-commerce integration features
- [ ] Credit scoring partnership highlights

### 7.3 Supply Chain Solution (`pages/business/supply-chain-solution.html`)
- [ ] Warehouse, fulfilment, supplier aggregation
- [ ] Visual: flow diagram

### 7.4 Big Data Aggregator (`pages/business/big-data-aggregator.html`)
- [ ] Data aggregation & validation
- [ ] Credit scoring for lending partners
- [ ] API integration highlights

---

## 8. Phase 5 — Investor Relations Pages

### Template: Document/table-heavy template

### 8.1 Common Elements
- [ ] Sidebar navigation (Investor Relations sub-menu)
- [ ] Breadcrumb
- [ ] Document download cards (PDF icon + title + download button)

### 8.2 Pages to Build
- [ ] **Shareholders Information** — Table/grid layout
- [ ] **Financial Highlights** — Stats cards + charts (simple CSS/bar charts)
- [ ] **Financial Statement** — Document list, download cards
- [ ] **Corporate Update** — News/blog card layout
- [ ] **Annual Report** — Year-based document list
- [ ] **Prospectus** — Document viewer/download
- [ ] **Supporting Professionals** — Team/partner cards
- [ ] **General Meeting of Shareholders** — Event info + documents
- [ ] **Shares Information** — Data table
- [ ] **Dividend Policy** — Text page with policy details

---

## 9. Phase 6 — ESG Pages

### Template: Text + document hybrid template

### 9.1 Environment (`pages/esg/environment.html`)
- [ ] Environmental initiatives content
- [ ] Image gallery (dark themed)

### 9.2 CSR Activities (`pages/esg/csr-activities.html`)
- [ ] Activity cards with images
- [ ] Timeline or grid layout

### 9.3 Governance Pages (9 halaman)
- [ ] **Code of Ethics** — Text page, accordion sections
- [ ] **BOC Charter** — Document-style text page
- [ ] **BOD Charter** — Document-style text page
- [ ] **Audit Committee** — Team cards + charter
- [ ] **Corporate Secretary** — Info page
- [ ] **Internal Audit** — Info page
- [ ] **Risk Management** — Framework diagram + text
- [ ] **Whistle Blowing System** — Info + reporting form
- [ ] **Anti Corruption Policy** — Document page

### 9.4 ESG Sidebar Navigation
- [ ] Persistent sidebar with all ESG sub-pages
- [ ] Active state indicator (neon green)
- [ ] Collapsible on mobile

---

## 10. Phase 7 — Utility Pages

### 10.1 News (`pages/news.html`)
- [ ] Blog/card grid layout
- [ ] Filter by category (optional)
- [ ] Pagination
- [ ] Card: Image + date badge + title + excerpt

### 10.2 Career (`pages/career.html`)
- [ ] Job listing cards
- [ ] Per card: Position + Department + Location + "Apply" button
- [ ] Company culture section

### 10.3 Contact (`pages/contact.html`)
- [ ] Company info card (address, email, phone)
- [ ] Embedded map (dark styled)
- [ ] Contact form (same as lead capture, simplified)
- [ ] Social media links

---

## 11. Phase 8 — Forms & Interactivity

### 8.1 Lead Capture Form (`js/components/form.js`)
- [ ] Form validation (HTML5 + custom JS)
- [ ] AJAX submission (simulated — no backend, show success message)
- [ ] Loading state pada submit button
- [ ] Success message: *"Thank you! Our team will get in contact with you shortly."*
- [ ] Error handling with inline messages
- [ ] Field mapping sesuai PRD:
  ```
  first_name → text (required)
  business_name → text (required)
  location → text (required, placeholder: "FMCG, Fashion, Skincare, etc")
  email → email (required)
  phone → tel (required)
  sc → select (B2B/B2C/B2B, B2C) (required)
  ig → textarea (optional)
  fb → textarea (optional)
  ```

### 8.2 Newsletter Form (`js/components/newsletter.js`)
- [ ] Email input + Subscribe button
- [ ] AJAX submission (simulated)
- [ ] Success: *"Thanks, your email has been submitted."*

### 8.3 Carousel (`js/components/carousel.js`)
- [ ] Vanilla JS carousel for "How We Did It" section
- [ ] Features: auto-play, swipe/drag, dots navigation, arrow keys
- [ ] Touch-enabled untuk mobile
- [ ] Smooth CSS transitions

### 8.4 Scroll Animations
- [ ] Intersection Observer API untuk fade-in/slide-up on scroll
- [ ] Staggered animation untuk card grids
- [ ] Navbar background transition on scroll

### 8.5 Accordion/Collapsible
- [ ] Untuk text-heavy pages (Articles of Association, policies)
- [ ] Smooth height transition
- [ ] Active state indicator

---

## 12. Phase 9 — Multi-language Support

### 9.1 Strategy
- [ ] Buat `js/utils/i18n.js` — JSON-based translation system
- [ ] File terpisah per bahasa:
  - `lang/en.json`
  - `lang/id.json`
- [ ] Semua teks menggunakan `data-i18n="key"` attribute
- [ ] Language switcher di navbar toggle class di `<html lang="...">`

### 9.2 Implementation
```
<!-- Usage in HTML -->
<h1 data-i18n="hero.title">We are SME-focused...</h1>
<p data-i18n="hero.subtitle">Offering digital products...</p>

<!-- JS applies translation -->
i18n.apply('en');  // reads lang/en.json, replaces all data-i18n elements
```

### 9.3 Translation Scope
- [ ] Navbar labels
- [ ] Footer labels
- [ ] Homepage all text
- [ ] Common labels (buttons, forms)
- [ ] Page titles & breadcrumbs
- [ ] Form placeholders & validation messages
- [ ] Per-page translations dilakukan saat membuat masing-masing halaman

---

## 13. Phase 10 — Polish, SEO & Performance

### 13.1 SEO
- [ ] Setiap halaman: unique `<title>`, `<meta description>`, `<meta keywords>`
- [ ] Open Graph tags: og:title, og:description, og:image, og:url
- [ ] Canonical URL per halaman
- [ ] hreflang tags: `<link rel="alternate" hreflang="en" ...>` dan `hreflang="id"`
- [ ] Structured data (JSON-LD): Organization, BreadcrumbList
- [ ] Semantic HTML throughout

### 13.2 Accessibility
- [ ] Skip to content link
- [ ] Proper heading hierarchy (h1 → h2 → h3, no skipping)
- [ ] Alt text pada semua images
- [ ] aria-labels pada interactive elements
- [ ] Focus visible states (neon green ring `#36F4A4`)
- [ ] Color contrast check (white on dark surfaces)
- [ ] Keyboard navigable (tab order, focus management)
- [ ] Form labels associated with inputs

### 13.3 Performance
- [ ] Lazy load images (`loading="lazy"`)
- [ ] Optimize images: WebP format, proper sizing
- [ ] Minimal CSS (Tailwind CDN, purged via CDN JIT)
- [ ] Defer non-critical JS
- [ ] Preload fonts
- [ ] Target: < 3s load time

### 13.4 Responsive Testing
- [ ] Mobile (<640px): single column, hamburger nav, 48px heading
- [ ] Tablet (640-1024px): 2-column grids, 70px heading
- [ ] Desktop (1024-1440px): full layout, 96px heading
- [ ] Large (>1440px): max-width container centered

### 13.5 Cross-browser
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

---

## 14. Task Checklist

### Phase 0 — Foundation
| # | Task | Status |
|---|------|--------|
| 0.1 | Buat `index.html` base template + Tailwind CDN | ⬜ |
| 0.2 | Konfigurasi Tailwind config inline | ⬜ |
| 0.3 | Setup Google Fonts (Inter) | ⬜ |
| 0.4 | Buat `css/custom.css` | ⬜ |
| 0.5 | Buat `js/utils/load-component.js` | ⬜ |
| 0.6 | Buat `js/app.js` | ⬜ |
| 0.7 | Siapkan placeholder assets (logo, icons) | ⬜ |

### Phase 1 — Core Layout
| # | Task | Status |
|---|------|--------|
| 1.1 | Buat `components/navbar.html` | ⬜ |
| 1.2 | Buat `js/components/navbar.js` (sticky, dropdown, mobile) | ⬜ |
| 1.3 | Buat `components/footer.html` | ⬜ |
| 1.4 | Buat `js/components/footer.js` | ⬜ |

### Phase 2 — Homepage
| # | Task | Status |
|---|------|--------|
| 2.1 | Hero banner section | ⬜ |
| 2.2 | "How We Did It" carousel section | ⬜ |
| 2.3 | "Why We Do It" section | ⬜ |
| 2.4 | Products grid section | ⬜ |
| 2.5 | Stats/trust section | ⬜ |
| 2.6 | CTA + lead capture form section | ⬜ |

### Phase 3 — Profile Pages (8 halaman)
| # | Task | Status |
|---|------|--------|
| 3.1 | Buat page template (hero + breadcrumb + sidebar) | ⬜ |
| 3.2 | About Us | ⬜ |
| 3.3 | Company History | ⬜ |
| 3.4 | Vision, Mission & Values | ⬜ |
| 3.5 | Corporate Structure | ⬜ |
| 3.6 | Organization Structure | ⬜ |
| 3.7 | Board of Commissioners | ⬜ |
| 3.8 | Board of Directors | ⬜ |
| 3.9 | Articles of Association | ⬜ |

### Phase 4 — Business Pages (4 halaman)
| # | Task | Status |
|---|------|--------|
| 4.1 | Buat product page template | ⬜ |
| 4.2 | P2P Lending | ⬜ |
| 4.3 | IT Solution | ⬜ |
| 4.4 | Supply Chain Solution | ⬜ |
| 4.5 | Big Data Aggregator | ⬜ |

### Phase 5 — Investor Relations (10 halaman)
| # | Task | Status |
|---|------|--------|
| 5.1 | Buat investor page template + sidebar nav | ⬜ |
| 5.2 | Shareholders Information | ⬜ |
| 5.3 | Financial Highlights | ⬜ |
| 5.4 | Financial Statement | ⬜ |
| 5.5 | Corporate Update | ⬜ |
| 5.6 | Annual Report | ⬜ |
| 5.7 | Prospectus | ⬜ |
| 5.8 | Supporting Professionals | ⬜ |
| 5.9 | General Meeting of Shareholders | ⬜ |
| 5.10 | Shares Information | ⬜ |
| 5.11 | Dividend Policy | ⬜ |

### Phase 6 — ESG Pages (11 halaman)
| # | Task | Status |
|---|------|--------|
| 6.1 | Buat ESG page template + sidebar nav | ⬜ |
| 6.2 | Environment | ⬜ |
| 6.3 | CSR Activities | ⬜ |
| 6.4 | Code of Ethics | ⬜ |
| 6.5 | BOC Charter | ⬜ |
| 6.6 | BOD Charter | ⬜ |
| 6.7 | Audit Committee | ⬜ |
| 6.8 | Corporate Secretary | ⬜ |
| 6.9 | Internal Audit | ⬜ |
| 6.10 | Risk Management | ⬜ |
| 6.11 | Whistle Blowing System | ⬜ |
| 6.12 | Anti Corruption Policy | ⬜ |

### Phase 7 — Utility Pages (3 halaman)
| # | Task | Status |
|---|------|--------|
| 7.1 | News page | ⬜ |
| 7.2 | Career page | ⬜ |
| 7.3 | Contact page | ⬜ |

### Phase 8 — Forms & Interactivity
| # | Task | Status |
|---|------|--------|
| 8.1 | Lead capture form logic | ⬜ |
| 8.2 | Newsletter form logic | ⬜ |
| 8.3 | Carousel JS component | ⬜ |
| 8.4 | Scroll animations (Intersection Observer) | ⬜ |
| 8.5 | Accordion/collapsible component | ⬜ |

### Phase 9 — Multi-language
| # | Task | Status |
|---|------|--------|
| 9.1 | Buat `js/utils/i18n.js` engine | ⬜ |
| 9.2 | Buat `lang/en.json` (semua teks) | ⬜ |
| 9.3 | Buat `lang/id.json` (terjemahan) | ⬜ |
| 9.4 | Language switcher di navbar | ⬜ |
| 9.5 | Apply `data-i18n` ke semua halaman | ⬜ |

### Phase 10 — Polish
| # | Task | Status |
|---|------|--------|
| 10.1 | SEO meta tags semua halaman | ⬜ |
| 10.2 | Accessibility audit & fixes | ⬜ |
| 10.3 | Image optimization | ⬜ |
| 10.4 | Responsive testing all breakpoints | ⬜ |
| 10.5 | Cross-browser testing | ⬜ |
| 10.6 | Performance optimization (< 3s) | ⬜ |

---

## 15. Estimasi Waktu

| Phase | Halaman/Tasks | Estimasi |
|-------|---------------|----------|
| **Phase 0** — Foundation | 7 tasks | 0.5 hari |
| **Phase 1** — Core Layout | 4 tasks | 1 hari |
| **Phase 2** — Homepage | 6 sections | 2 hari |
| **Phase 3** — Profile | 8 halaman + template | 2 hari |
| **Phase 4** — Business | 4 halaman + template | 1.5 hari |
| **Phase 5** — Investor | 10 halaman + template | 2.5 hari |
| **Phase 6** — ESG | 11 halaman + template | 2.5 hari |
| **Phase 7** — Utility | 3 halaman | 1 hari |
| **Phase 8** — Forms/JS | 5 komponen | 1.5 hari |
| **Phase 9** — i18n | 5 tasks | 1.5 hari |
| **Phase 10** — Polish | 6 tasks | 1.5 hari |
| **TOTAL** | **~37 halaman + komponen** | **~18 hari kerja** |

---

## 📝 Notes

1. **Prioritas pengembangan**: Homepage → Profile → Business → Forms → Investor → ESG → Utility → i18n → Polish
2. **Konten placeholder**: Gunakan konten dari PRD untuk semua halaman. Konten aktual bisa diganti nanti.
3. **Tanpa backend**: Semua form submission disimulasikan (tampilkan success message). Tidak ada backend/server.
4. **Font**: Inter digunakan sebagai pengganti NeueHaasGrotesk (berlisensi bebas, mirip karakternya, support variable weights)
5. **Component loading**: Menggunakan `fetch()` untuk load HTML partials — **harus dijalankan via local server** (bukan `file://`) karena CORS. Gunakan `npx serve` atau Live Server VS Code.
