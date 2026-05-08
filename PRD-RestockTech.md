# 📋 PRODUCT REQUIREMENTS DOCUMENT (PRD)
## RestockTech — SME-Focused Financial & Technology Platform

> **Dokumen ini di-reverse engineer dari** [https://restock.tech/en/](https://restock.tech/en/)  
> **Tanggal:** 7 Mei 2026  
> **Versi:** 1.0  

---

## 1. 📌 Executive Summary

**RestockTech** (PT. Cerita Restock Teknologi Amannah) adalah platform fintech dan teknologi yang berfokus pada **UMKM (SME)** di Indonesia. Platform ini menyediakan **produk digital dan ekosistem terintegrasi** yang mencakup P2P Lending, IT Solution, Supply Chain Solution, dan Big Data Aggregator yang tumbuh sesuai kebutuhan klien.

### Tagline
> *"We are SME-focused financial and technology partner offering digital products and ecosystem that grow with our client needs"*

---

## 2. 🎯 Visi & Tujuan Produk

### 2.1 Problem Statement
| # | Problem | Impact |
|---|---------|--------|
| 1 | UMKM sulit mengakses pembiayaan modal kerja | Pertumbuhan bisnis terhambat |
| 2 | Minimnya solusi supply chain terjangkau untuk UKM | Operasional tidak efisien |
| 3 | Credit scoring UMKM belum teroptimasi | Risiko kredit tinggi bagi lender |
| 4 | Fragmentasi data bisnis UMKM | Pengambilan keputusan lambat |

### 2.2 Tujuan
- **Membangun ekosistem closed-loop** dari pembiayaan hingga data analytics untuk UMKM
- **Mendemokratisasi akses keuangan** bagi UMKM dengan potensi pertumbuhan tinggi
- **Mendukung gerakan brand lokal** Indonesia bersama pemerintah
- **Menyediakan alternatif investasi** bagi investor yang ingin berinvestasi di UMKM modern

---

## 3. 👥 Target Pengguna (User Personas)

### 3.1 Primary Users
| Persona | Deskripsi | Kebutuhan Utama |
|---------|-----------|-----------------|
| **Pemilik UMKM** | Pelaku bisnis kecil-menengah (FMCG, Fashion, Skincare, dll) | Modal kerja cepat, warehouse, fulfilment |
| **Borrower/Peminjam** | UMKM yang butuh inventory financing | Pinjaman berbasis inventaris dengan bunga kompetitif |
| **Lender/Investor** | Investor individual atau institusi | Return investasi menarik dengan risiko terukur |

### 3.2 Secondary Users
| Persona | Deskripsi | Kebutuhan Utama |
|---------|-----------|-----------------|
| **Mitra Ecosystem** | Warehouse provider, supplier, IT partner | Akses ke jaringan UMKM |
| **Institutional Partner** | Bank, financial institution | Data credit scoring UMKM |

---

## 4. 🏗️ Arsitektur Produk & Ekosistem

### 4.1 Ekosistem Closed-Loop

```
┌──────────────────────────────────────────────────────────┐
│                    RESTOCKTECH ECOSYSTEM                  │
│                                                          │
│  ┌─────────────┐    ┌─────────────┐    ┌──────────────┐  │
│  │ P2P LENDING  │◄──►│  IT SOLUTION │◄──►│  SUPPLY CHAIN│  │
│  │              │    │              │    │  SOLUTION    │  │
│  │ • Inventory  │    │ • E-commerce │    │ • Warehouse  │  │
│  │   Financing  │    │ • Credit     │    │ • Fulfilment │  │
│  │ • Ecosystem  │    │   Scoring    │    │ • Supplier   │  │
│  │   Partners   │    │ • Partnership│    │   Aggregator │  │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘  │
│         │                   │                   │          │
│         └───────────┬───────┴───────────────────┘          │
│                     ▼                                      │
│           ┌──────────────────┐                             │
│           │ BIG DATA         │                             │
│           │ AGGREGATOR       │                             │
│           │                  │                             │
│           │ • Multi-data     │                             │
│           │   Aggregation    │                             │
│           │ • Credit Scoring │                             │
│           │ • Validation     │                             │
│           └──────────────────┘                             │
└──────────────────────────────────────────────────────────┘
```

### 4.2 Core Modules

#### 4.2.1 🏦 P2P Lending
| Aspek | Detail |
|-------|--------|
| **Model Bisnis** | Inventory Financing sebagai core P2P business model |
| **Fitur Utama** | Pembiayaan berbasis inventaris, product development berbasis ecosystem partners |
| **Target** | UMKM yang membutuhkan modal untuk restock inventory |
| **Revenue Model** | Spread/bunga pinjaman, fee platform |

#### 4.2.2 💻 IT Solution
| Aspek | Detail |
|-------|--------|
| **Model Bisnis** | Cross-selling IT solutions kepada klien untuk bisnis e-commerce |
| **Fitur Utama** | Solusi e-commerce terintegrasi, penguatan model credit scoring melalui partnership |
| **Target** | UMKM yang menjalankan bisnis online/offline |
| **Revenue Model** | SaaS subscription, implementation fee |

#### 4.2.3 📦 Supply Chain Solution
| Aspek | Detail |
|-------|--------|
| **Model Bisnis** | Cross-selling warehouse & fulfilment services kepada klien |
| **Fitur Utama** | Layanan gudang, fulfilment, agregasi supplier untuk bisnis |
| **Target** | UMKM yang butuh storage dan distribusi |
| **Revenue Model** | Storage fee, fulfilment fee, margin supplier |

#### 4.2.4 📊 Big Data Aggregator
| Aspek | Detail |
|-------|--------|
| **Model Bisnis** | Credit scoring UMKM untuk lending partner |
| **Fitur Utama** | Agregasi & validasi multiple data points, robust SME credit scoring |
| **Target** | Lender, financial institution, partner |
| **Revenue Model** | API access fee, data licensing, scoring fee |

---

## 5. 🔧 Methodology: "How We Did It?"

Platform RestockTech beroperasi berdasarkan **4 pilar metodologi**:

| Pilar | Nama | Deskripsi |
|-------|------|-----------|
| 1 | **GrowthHacking** | Growth-focused solution, support lean businesses, inventory-based lending |
| 2 | **GoodKarma** | Good intentions, customer stickiness, recurring borrowers |
| 3 | **LearningSystem** | Big data optimization, open API credit scoring, real-time data |
| 4 | **ConnectedSolution** | Identify value chain, solution partners, data aggregation |

---

## 6. 🖥️ Platform Requirements (Website)

### 6.1 Halaman & Fitur Website

#### 6.1.1 Homepage
| Section | Komponen | Deskripsi |
|---------|----------|-----------|
| **Hero Banner** | Full-width banner + gradient overlay | Tagline utama + CTA "Learn More" |
| **How We Did It** | Carousel (Slick.js) | 4 slide: GrowthHacking, GoodKarma, LearningSystem, ConnectedSolution |
| **Why We Do It** | Image + bullet points | 4 alasan utama perusahaan |
| **Products** | Grid 4 kolom | P2P Lending, IT Solution, Supply Chain, Big Data |
| **CTA/Contact** | Form registrasi | Lead capture form |

#### 6.1.2 Profil Perusahaan
| Halaman | URL Path |
|---------|----------|
| About Us | `/en/about/` |
| Company History | `/en/company-history/` |
| Vision, Mission, and Values | `/en/company-vision-mission-and-values/` |
| Corporate Structure | `/en/corporate-structure/` |
| Organization Structure | `/en/organization-structure/` |
| Board of Commissioners | `/en/board-of-commissioners/` |
| Board of Directors | `/en/board-of-directors/` |
| Articles of Association | `/en/articles-of-association/` |

#### 6.1.3 Our Business
| Halaman | URL Path |
|---------|----------|
| Supply Chain Solution | `/en/supply-chain-solution/` |
| IT Solution | `/en/it-solution/` |
| P2P Lending | `/en/p2p-lending/` |
| Big Data Aggregator | `/en/big-data-aggregator/` |

#### 6.1.4 Investor Relations
| Halaman | URL Path |
|---------|----------|
| Shareholders Information | `/en/shareholders-information/` |
| Financial Highlights | `/en/financial-highlights/` |
| Financial Statement | `/en/financial-statement/` |
| Corporate Update | `/en/corporate-update/` |
| Annual Report | `/en/annual-report/` |
| Prospectus | `/en/prospectus/` |
| Supporting Professionals | `/en/supporting-professionals/` |
| General Meeting of Shareholders | `/en/general-meeting-of-shareholdersand-public-expose/` |
| Shares Information | `/en/shares-information/` |
| Dividend Policy | `/en/dividend-policy/` |

#### 6.1.5 ESG (Environmental, Social, Governance)
| Halaman | URL Path |
|---------|----------|
| Environment | `/en/lingkungan/` |
| CSR Activities | `/en/csr-activities/` |
| Code of Ethics | `/en/code-of-ethics/` |
| BOC Charter | `/en/boc-charter/` |
| BOD Charter | `/en/bod-charter/` |
| Audit Committee | `/en/audit-committee/` |
| Corporate Secretary | `/en/corporate-secretary/` |
| Internal Audit | `/en/internal-audit/` |
| Risk Management | `/en/risk-management/` |
| Whistle Blowing System | `/en/whistle-blowing-system/` |
| Anti Corruption Policy | `/en/anti-corruption-policy/` |

#### 6.1.6 Halaman Lainnya
| Halaman | URL Path |
|---------|----------|
| News | `/en/news/` |
| Career | `/en/career/` |
| Contact | `/en/contact/` |

---

### 6.2 Lead Capture Form

Form registrasi untuk UMKM yang ingin bergabung:

| Field | Type | Placeholder | Required |
|-------|------|-------------|----------|
| `first_name` | text | "Your name" | ✅ |
| `business_name` | text | "Business Name" | ✅ |
| `location` | text | "ex: FMCG, Fashion, Skincare, etc" | ✅ |
| `email` | email | "Email" | ✅ |
| `phone` | number | "Phone" | ✅ |
| `sc` | select | Sales Channel (B2B/B2C/B2B, B2C) | ✅ |
| `ig` | textarea | "let us know your business needs..." | ❌ |
| `fb` | textarea | "let us know your social media & marketplace link" | ❌ |

**Submission behavior:**
- AJAX submit ke `wp-admin/admin-ajax.php`
- Success message: *"Thank you! Our team will get in contact with you shortly."*

### 6.3 Newsletter Subscription
- Email input + Subscribe button
- AJAX-based submission
- Success: *"Thanks, your email has been submitted."*

---

## 7. 🌐 Technical Stack

### 7.1 Frontend
| Teknologi | Keterangan |
|-----------|------------|
| **CMS** | WordPress 6.9.4 |
| **Page Builder** | Elementor 3.16.6 |
| **Theme** | Bootstrap Fitness (child theme) |
| **CSS Framework** | Bootstrap (bundle) |
| **Carousel** | Slick.js 1.9.0 + Owl Carousel |
| **Fonts** | Mulish (body), Teko (heading), Roboto |
| **Icons** | Font Awesome 4.7.0 |
| **Slider** | Swiper.js 8.4.5 |

### 7.2 Backend
| Teknologi | Keterangan |
|-----------|------------|
| **Server** | WordPress (PHP) |
| **Database** | MySQL (WordPress default) |
| **AJAX** | WordPress Admin AJAX |
| **Multilingual** | TranslatePress 2.6.4 (EN/ID) |

### 7.3 Branding & Design System
| Elemen | Value |
|--------|-------|
| **Primary Color** | RGB(1, 9, 71) — Navy Blue |
| **Secondary Color** | RGB(0, 0, 0) — Black |
| **Light Color** | RGB(255, 255, 255) — White |
| **Text Color** | RGB(117, 117, 117) — Grey |
| **Body Font** | Mulish, 16px base, line-height 1.5 |
| **Heading Font** | Teko |
| **Logo Height** | 60px |
| **Border Radius** | 15px (card sections) |

---

## 8. 📱 Multi-language Support

| Bahasa | Code | URL |
|--------|------|-----|
| English | `en_US` | `https://restock.tech/en/` |
| Bahasa Indonesia | `id_ID` | `https://restock.tech/id/` |

**Implementasi:** TranslatePress plugin dengan URL-based language switching

---

## 9. 🏢 Informasi Perusahaan

| Item | Detail |
|------|--------|
| **Nama Legal** | PT. Cerita Restock Teknologi Amannah |
| **Headquarter** | Sequis Tower Level 19 Unit 6B, Jl. Jenderal Sudirman Kav. 71, Kawasan SCBD, Senayan, Jakarta Selatan 12190 |
| **Email** | marketing@restock.tech |
| **Telepon** | (021) 40001048 |
| **LinkedIn** | linkedin.com/company/97441388 |
| **Instagram** | @restock.tech |
| **Bourse-listed** | Ya (terdapat halaman Investor Relations lengkap) |

---

## 10. 🔒 Non-Functional Requirements

| Kategori | Requirement |
|----------|-------------|
| **Performance** | Website load time < 3 detik |
| **Responsive** | Mobile-first design, breakpoints: mobile (d-sm-block), tablet, desktop (d-md-block) |
| **Accessibility** | Skip to content link, aria labels, semantic HTML |
| **SEO** | Canonical URLs, hreflang tags, Open Graph, structured data |
| **Security** | Form autocomplete disabled, AJAX-based form submission |
| **Compliance** | OJK regulations (P2P Lending), ESG reporting, Whistle Blowing System |
| **Browser** | Modern browsers (Chrome, Firefox, Safari, Edge) |

---

## 11. 📊 Key Performance Indicators (KPIs)

### 11.1 Business KPIs
| Metrik | Target |
|--------|--------|
| Total UMKM terdanai | Growth QoQ |
| Loan disbursement value | Sesuai forecast |
| NPL (Non-Performing Loan) Ratio | < 5% |
| Customer retention rate | > 70% |
| Recurring borrowers | > 50% |

### 11.2 Platform KPIs
| Metrik | Target |
|--------|--------|
| Website visitors | Growth MoM |
| Lead conversion rate | > 5% |
| Newsletter subscribers | Growth MoM |
| Form submission rate | > 3% |

---

## 12. 🗺️ Information Architecture (Sitemap)

```
restock.tech
├── Home (/)
├── Profile
│   ├── About Us
│   ├── Company History
│   ├── Vision, Mission & Values
│   ├── Corporate Structure
│   ├── Organization Structure
│   ├── Board of Commissioners
│   ├── Board of Directors
│   └── Articles of Association
├── Our Business
│   ├── Supply Chain Solution
│   ├── IT Solution
│   ├── P2P Lending
│   └── Big Data Aggregator
├── Investor
│   ├── Shareholders Information
│   ├── Financial Highlights
│   ├── Financial Statement
│   ├── Corporate Update
│   ├── Annual Report
│   ├── Prospectus
│   ├── Supporting Professionals
│   ├── General Meeting of Shareholders
│   ├── Shares Information
│   └── Dividend Policy
├── News
├── ESG
│   ├── Environment
│   ├── CSR Activities
│   └── Governance
│       ├── Code of Ethics
│       ├── BOC Charter
│       ├── BOD Charter
│       ├── Audit Committee
│       ├── Corporate Secretary
│       ├── Internal Audit
│       ├── Risk Management
│       ├── Whistle Blowing System
│       └── Anti Corruption Policy
├── Career
└── Contact
```

---

## 13. 🚀 Future Considerations (Rekomendasi)

Berdasarkan analisis website, berikut rekomendasi pengembangan:

| Area | Rekomendasi |
|------|-------------|
| **Mobile App** | Develop mobile app untuk borrower (UMKM) dan lender |
| **Dashboard** | Self-service dashboard untuk monitoring loan, inventory, dan analytics |
| **API Platform** | Open API untuk integrasi dengan marketplace (Tokopedia, Shopee, dll) |
| **AI/ML Credit Scoring** | Enhanced credit scoring model menggunakan machine learning |
| **Real-time Analytics** | Dashboard analytics real-time untuk UMKM |
| **Multi-country** | Ekspansi ke negara Asia Tenggara lainnya |
| **Digital KYC** | Implementasi e-KYC untuk onboarding lebih cepat |
| **Chatbot** | AI chatbot untuk customer support |

---

## 14. 📎 Appendix

### A. Struktur URL
- English: `https://restock.tech/en/{page}/`
- Indonesian: `https://restock.tech/id/{page}/`

### B. Contact Form Fields Mapping
```
first_name    → Nama lengkap pendaftar
business_name → Nama bisnis/usaha
location      → Industri bisnis (FMCG, Fashion, Skincare, dll)
email         → Email kontak
phone         → Nomor telepon
sc            → Sales Channel (B2B/B2C)
ig            → Inquiry/kebutuhan bisnis
fb            → Social media & marketplace link
```

### C. ESG Governance Structure
```
Board of Commissioners (BOC)
├── BOC Charter
└── Audit Committee

Board of Directors (BOD)
├── BOD Charter
├── Corporate Secretary
├── Internal Audit
├── Risk Management
└── Whistle Blowing System

Policies:
├── Code of Ethics
└── Anti Corruption Policy
```

---

> **Dokumen ini dibuat berdasarkan reverse engineering dari website publik restock.tech.**  
> **Untuk keperluan internal product development.**
