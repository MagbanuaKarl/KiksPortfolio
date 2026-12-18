# Karl Caniel — Developer Portfolio

[![CI](https://github.com/MagbanuaKarl/KiksPortfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/MagbanuaKarl/KiksPortfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live Site](https://img.shields.io/badge/Live-kiks--portfolio--eight.vercel.app-0F172A?logo=vercel)](https://kiks-portfolio-eight.vercel.app)

Personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Firebase**, deployed on **Vercel**.

## Highlights
- **Dynamic Content Management** — Profile details and featured projects managed via Firebase / Firestore.
- **Modern Next.js Architecture** — App Router with clear separation between Server Components and Client Components (`ProjectsPageClient`).
- **Responsive, Calm UI** — Minimal layout styled with Tailwind CSS v4, designed for fast recruiter readability across desktop and mobile.

## Architecture

```mermaid
flowchart LR
    Visitor["Visitor / Recruiter"] --> NextApp["Next.js 16 App Router (Vercel)"]
    NextApp --> Server["Server Components & API Routes"]
    NextApp --> Client["Interactive Client Components"]
    Server --> FirebaseAdmin["Firebase Admin SDK"]
    Client --> FirebaseClient["Firebase Client SDK"]
    FirebaseAdmin --> Firestore[("Cloud Firestore")]
    FirebaseClient --> Firestore
```

## Tech Stack
- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Backend / Data:** Firebase & Firebase Admin SDK
- **Deployment:** Vercel

## Local Development

```bash
git clone https://github.com/MagbanuaKarl/KiksPortfolio.git
cd KiksPortfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## License
Distributed under the [MIT License](LICENSE).