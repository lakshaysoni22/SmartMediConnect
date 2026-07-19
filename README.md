<div align="center">

# 🏥 SmartMediConnect - Enterprise Healthcare Management System

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live%20Production-success?style=for-the-badge&logo=vercel&logoColor=white)](https://smartmediconnect-delta.vercel.app)
[![Custom Domain](https://img.shields.io/badge/Custom%20Domain-smartmediconnect.me-blue?style=for-the-badge&logo=namecheap&logoColor=white)](https://smartmediconnect.me)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.1-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<p align="center">
  <b>A state-of-the-art, ultra-fast, responsive healthcare ecosystem featuring 3 specialized portals, HTML5 History API navigation, mobile drawer controls, Vercel Web Analytics, and Gemini AI health bot integration.</b>
</p>

[🌐 Live Production App](https://smartmediconnect-delta.vercel.app) • [📱 Custom Domain](https://smartmediconnect.me) • [📖 Features](#-key-features) • [🚀 Quick Start](#-quick-start)

---

</div>

> [!IMPORTANT]
> **Production Status: 100% Ready & Live Worldwide**  
> SmartMediConnect is deployed globally on Vercel with zero critical bugs, 60fps silky smooth transitions, mobile gesture navigation support, and responsive UI scaling for screens from 320px to 4K displays.

---

## 🌟 Live Production Links

| Environment | Access Link | Status |
| :--- | :--- | :--- |
| 🚀 **Vercel Production** | [smartmediconnect-delta.vercel.app](https://smartmediconnect-delta.vercel.app) | ![Ready](https://img.shields.io/badge/Status-Ready-brightgreen) |
| 🌐 **Custom Domain** | [smartmediconnect.me](https://smartmediconnect.me) | ![Live](https://img.shields.io/badge/Status-Live-blue) |
| 💻 **Local Network Access** | `http://<YOUR_LOCAL_IP>:3001` (`vite --host`) | ![Active](https://img.shields.io/badge/Status-Active-orange) |

---

## 🔐 Portal Demo Credentials

Test all three specialized healthcare portals using these credentials:

| Portal | Role | Email Format | Password | Accent Theme |
| :--- | :--- | :--- | :--- | :--- |
| 👤 **Patient Portal** | Patient Access | `patient@gmail.com` | `123456789` | Medicare Blue (`#137fec`) |
| 🩺 **Doctor Portal** | Clinical Access | `doctor@hospital.com` | `123456789` | Clinical Teal/White |
| 🏥 **Admin Portal** | Hospital Admin | `admin@hospital.com` | `123456789` | Royal Purple (`#8b5cf6`) |

> [!TIP]
> Any valid email address containing an `@` symbol paired with password `123456789` will successfully log into demo mode across all portals.

---

## ✨ Key Features & Architecture

```mermaid
graph TD
    A[SmartMediConnect Ecosystem] --> B[Landing & Public Discovery]
    A --> C[Patient Portal]
    A --> D[Doctor Portal]
    A --> E[Admin Portal]
    
    B --> B1[Symptom Checker]
    B --> B2[Health Knowledge Hub]
    B --> B3[Premium Plans]
    
    C --> C1[Appointments & E-Prescriptions]
    C --> C2[Lab Results & Vitals]
    C --> C3[Gemini AI Health Assistant]
    
    D --> D1[Patient EMR & Diagnostics]
    D --> D2[Earnings & Consultations]
    D --> D3[Medical News Feed]
    
    E --> E1[Staff Management & Approvals]
    E --> E2[Financials & Hospital Analytics]
    E --> E3[Complaints & Security Governance]
```

### 📱 1. Responsive Mobile & Desktop Engine
- **HTML5 History API**: Native `pushState` and `popstate` navigation integration so mobile swipe-back gestures and browser back buttons transition smoothly without quitting or reloading the app.
- **Mobile Navigation Drawer**: Dedicated slide-over drawer menus in `PublicNavigation.tsx` and `PatientSidebar.tsx` with backdrop blur overlays.
- **Touch Optimizations**: All buttons and touch targets adhere to a minimum 44px height for effortless phone navigation.

### 🎨 2. Design System & Glassmorphism Aesthetics
- **Fluid Layouts**: Modern glassmorphism panels, soft ambient background glows, and GPU-accelerated micro-animations (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Font & Icon Loading**: Google Fonts `Inter` paired with `Material Symbols Outlined` configured with `display=block` to eliminate raw icon text flashes on page load.
- **Dark Mode Engine**: Persistent dark mode stored in `localStorage` with system preference detection.

### 🤖 3. AI Healthcare & Analytics Integration
- **Gemini AI Health Bot**: Integrated with Google AI Gemini Flash model and local healthcare fallbacks for safe symptom analysis.
- **Vercel Analytics & Speed Insights**: Real-time visitor tracking and Core Web Vitals monitoring natively baked in (`@vercel/analytics` & `@vercel/speed-insights`).

---

## 💻 Tech Stack & Dependencies

```
Core Framework    : React 18.3.1 + TypeScript 5.0+
Build Tooling     : Vite 6.3.5 with @tailwindcss/vite
Styling           : Tailwind CSS v4.1 & Custom Vanilla CSS
UI Components     : Radix UI Primitives, Lucide React, Material Symbols
Charts & Visuals  : Recharts 2.15.2
Database & Auth   : Supabase JS Client 2.103.0
Analytics & Speed : @vercel/analytics, @vercel/speed-insights
Hosting           : Vercel Production & Namecheap Custom Domain
```

---

## ⚡ Local Setup & Development

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/lakshaysoni22/SmartMediConnect.git
cd SmartMediConnect
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Setup Environment Variables
Copy `.env.example` to `.env.local`:
```bash
# Windows PowerShell
Copy-Item .env.example .env.local

# Linux/macOS
cp .env.example .env.local
```

### 4️⃣ Start Development Server with Network Access
```bash
npm run dev
```
Output:
```
  ➜  Local:   http://localhost:3001/
  ➜  Network: http://192.168.x.x:3001/
```
> Opening the **Network** URL on any mobile phone connected to the same Wi-Fi will load the live app instantly!

---

## 📦 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server with `--host` enabled for local network phone access |
| `npm run check:env` | Validates `.env.local` keys and environment variables |
| `npm run build` | Compiles TypeScript and builds optimized production bundle in `build/` |
| `npm run preview:cf` | Previews local build using Cloudflare Wrangler |

---

## 📊 Performance & Optimization Summary

```
⚡ Module Transformation : 1013 modules transformed in ~3.9s
⚡ Font Loading          : Zero layout shift (Material Symbols display=block)
⚡ Animation Timings     : Smooth 60fps transitions (0.3s cubic-bezier)
⚡ Accessibility         : Fully keyboard accessible with 44px touch targets
⚡ Production Bundle     : Code-split chunks with optimized vendor separation
```

---

## 📄 License & Credits

Distributed under the **MIT License**. Created with ❤️ by [Lakshay Soni](https://github.com/lakshaysoni22).

- **Project Repository**: [github.com/lakshaysoni22/SmartMediConnect](https://github.com/lakshaysoni22/SmartMediConnect)
- **Live Site**: [smartmediconnect-delta.vercel.app](https://smartmediconnect-delta.vercel.app)
- **Custom Domain**: [smartmediconnect.me](https://smartmediconnect.me)