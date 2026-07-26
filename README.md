# Poojitha Maramreddy - Personal Portfolio Website

![Poojitha Maramreddy Portfolio](public/file.svg)

An ultra-sleek, premium personal portfolio website designed for **Poojitha Maramreddy**, Data Analyst | Data Scientist | Python Developer | AI & Machine Learning Enthusiast. Inspired by modern SaaS design principles from Apple, Vercel, Linear, Stripe, and Notion.

## 🌟 Candidate Overview

- **Name:** Poojitha Maramreddy
- **Role:** Data Analyst | Data Scientist | Python Developer | AI & Machine Learning Enthusiast
- **Location:** Hyderabad, India
- **Phone:** +91 8019041046
- **Email:** poojithamaramreddy@gmail.com
- **LinkedIn:** [linkedin.com/in/poojitha-maramreddy-03b024300](https://www.linkedin.com/in/poojitha-maramreddy-03b024300)
- **GitHub:** [github.com/PoojithaMaramreddy](https://github.com/PoojithaMaramreddy)
- **Education:** B.Tech in Computer Science & Engineering, Dr. M.G.R Educational & Research Institute, Chennai (CGPA: 8.67/10)

---

## 🛠️ Technology Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org) with TypeScript
- **Styling & CSS:** [Tailwind CSS v4](https://tailwindcss.com), Dark Mode by default, Glassmorphism, Custom Spotlight Gradients
- **Animations:** [Framer Motion](https://framer.com/motion), Canvas Particle Mesh, Animated Typing Effect, Counter Animations
- **Components & Icons:** [Lucide Icons](https://lucide.dev), `clsx`, `tailwind-merge`, Custom Toast Notifications
- **Deployment:** Production-ready for direct deployment on [Vercel](https://vercel.com)

---

## ✨ Features & Architecture

- ⚡ **Minimal & Elegant SaaS Aesthetic**: Inspired by Vercel & Linear dark mode with glowing ambient spotlights.
- 🎯 **Hero Section**: Animated typing effect, interactive particle canvas background, CTA buttons, and company target ticker.
- 💡 **Skills Ecosystem**: Categorized skills grid (Programming, Data Analytics, Libraries, ML/AI, Databases, Tools) with instant search filter.
- 📊 **Featured Projects**:
  - **Customer IQ & Retention Analytics Platform**: End-to-end customer purchasing behavior analysis, RFM segmentation, churn prediction ML model (94.2% accuracy), and Power BI reporting.
  - **IoT V-Secure**: Smart vehicle safety system with ESP8266, MQ-3 alcohol sensor, flame detector, GPS tracking, and GSM emergency SMS alerts.
  - **Interactive Case Study Modal**: Deep dive modal into architecture, problem statement, key discoveries, and business impact.
- 🎓 **Education Timeline**: Apple-style timeline node for B.Tech CSE degree at Dr. M.G.R Educational and Research Institute (CGPA: 8.67/10).
- 🏆 **Certifications & Achievements**: HackerRank SQL Gold Badge (5 Stars), HackerRank SQL Intermediate Certification, HackerRank Python Silver Badge, and animated milestone counters.
- 🐙 **GitHub Open Source Activity**: Live profile summary, language distribution breakdown, 52-week contribution heatmap simulation with tooltips, streak counter, and pinned repos.
- ✉️ **Contact Form & Toast System**: Form validation, direct email copying, location info, toast notifications, and celebratory confetti burst.
- 📄 **Interactive Resume Previewer**: Built-in ATS-optimized resume modal with print support and direct HTML/Doc download link.
- 🌐 **SEO & Performance**: OpenGraph tags, Twitter cards, JSON-LD Schema structured data, custom 404 page, `sitemap.xml`, and `robots.txt`.

---

## 📁 Directory Structure

```text
/portfolio
├── app/
│   ├── globals.css          # Dark theme tokens, keyframes, scrollbar & glassmorphism
│   ├── layout.tsx           # Root layout, metadata, JSON-LD schema & font loader
│   ├── loading.tsx          # App Router loading state
│   ├── not-found.tsx        # Custom 404 page
│   ├── page.tsx             # Main single-page portfolio layout
│   ├── robots.ts            # Robots.txt generator
│   └── sitemap.ts           # Sitemap.xml generator
├── components/
│   ├── sections/            # Navbar, Hero, About, Skills, Projects, Education, etc.
│   ├── theme/               # ThemeProvider & ThemeToggle
│   └── ui/                  # SpotlightCard, ParticleBackground, TypingEffect, Counter, Toast
├── constants/
│   └── site.ts              # Site metadata, links, nav items & target companies
├── data/
│   └── portfolio.ts         # Central portfolio data (projects, skills, education, stats)
├── hooks/
│   ├── useActiveSection.ts  # Scroll-spy navigation hook
│   └── useToast.ts          # Toast notification manager hook
├── lib/
│   └── utils.ts             # Tailwind class merge helper
├── public/                  # Assets, icons, and downloadable resume file
├── types/
│   └── portfolio.ts         # TypeScript interfaces
├── package.json
└── vercel.json              # Vercel deployment configuration
```

---

## 🚀 Getting Started Locally

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for Production:**
   ```bash
   npm run build
   ```

4. **Deploy to Vercel:**
   ```bash
   npx vercel
   ```

---

&copy; Poojitha Maramreddy. Built with Next.js, TypeScript, and Tailwind CSS.
