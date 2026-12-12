🚕 Most taxi websites are still stuck in 2015.

 ![Static Badge](https://img.shields.io/badge/React-v19.2-61DAFB?logo=react&logoColor=black&color=61DAFB)
   ![Static Badge](https://img.shields.io/badge/Neon-00E599?logo=neon&logoColor=white&color=00E599)
  ![Static Badge](https://img.shields.io/badge/Vite-v8.3-646CFF?logo=vite&logoColor=white&color=646CFF)
  ![Static Badge](https://img.shields.io/badge/React_Router-v7.18-CA4245?logo=reactrouter&logoColor=white&color=CA4245)
  ![Static Badge](https://img.shields.io/badge/Bootstrap-v5.3-7952B3?logo=bootstrap&logoColor=white&color=7952B3)
  ![Static Badge](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white&color=339933)
  ![Static Badge](https://img.shields.io/badge/Express-v5.3-000000?logo=express&logoColor=white&color=000000)
  ![Static Badge](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white&color=4169E1)
  ![Static Badge](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white&color=000000)
  ![Static Badge](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&color=F7DF1E)

A static template. A dead booking form. Zero control for the owner.

I dug into a project that blows that approach away: a full-stack Taxi Booking CMS for **Harshu Tour and Travels** — built as a Vercel-native monorepo, not just a landing page.

**The core idea in 3 sentences:**
This is a database-driven booking platform with a React frontend and Express + PostgreSQL backend. Every section — banners, fleet, services, testimonials, bookings — is dynamic and managed by the admin. It deploys as two Vercel services (frontend + API) with a single `vercel.json`.

**Why this stack hits different:**

**The Old Way 👎**
→ WordPress + heavy plugins + PHP hosting
→ Hardcoded prices, images, and content in HTML
→ Booking = `mailto:` or Google Form
→ No real admin dashboard, no API, slow to scale

**The New Way — This Project ✅**
→ **Frontend:** React 19 + Vite + React Router 7 — instant HMR, SPA routing, component-driven
→ **UI:** Bootstrap 5 + Swiper + Lucide React for responsive, production-grade UI
→ **Backend:** Express 5 + Node.js with Helmet, CORS, Rate Limiting & JWT auth
→ **Database:** PostgreSQL with 11 tables (banners, taxis, bookings, services, testimonials, etc.)
→ **Media:** Multer uploads with Vercel `/tmp` handling for serverless
→ **Deploy:** Vercel multi-service rewrites — `/api/*` → backend, `/*` → frontend
→ **Admin:** JWT-protected CMS for fleet pricing (one-way / round-trip / driver charge), banners, services & bookings

**The paradigm shift:**
Most taxi sites are brochures. This one is an *operating system* for a travel business.

Need to update fleet pricing? Change banner? Add a new Innova or Dzire with seat capacity & AC type? The owner does it from the admin panel — no developer needed. Bookings flow directly into Postgres and show up in the dashboard.

Built with: React • Vite • React Router • Bootstrap • Express • PostgreSQL • JWT • Vercel

It's how you take a local taxi business from offline calls to online bookings in one clean architecture.

Repo: https://github.com/Vorpalv2/taxi-booking-website

#React #Vite #NodeJS #ExpressJS #PostgreSQL #FullStack #WebDevelopment #Vercel #JavaScript #BuildInPublic
