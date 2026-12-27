<p align="center">
  <img src="docs/banner.svg" alt="AgriRise Banner" width="100%" />
</p>

<h1 align="center">AgriRise — Turn Farm Waste into Income</h1>

<p align="center">
  A React + Vite frontend prototype connecting farmers and agricultural businesses to turn farm waste into income through a Waste-to-Wealth marketplace, micro-insurance demo, order tracking, and rule-based assistant.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="MIT License" />
  <img src="https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-4.0-646CFF?logo=vite&logoColor=white" alt="Vite 4" />
  <img src="https://img.shields.io/badge/Status-Frontend%20Prototype-f59e0b" alt="Frontend Prototype" />
  <a href="https://anushka10-18.github.io/AgriRise/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-222222?logo=githubpages&logoColor=white" alt="Live Demo" /></a>
</p>

<p align="center">
  <strong><a href="https://anushka10-18.github.io/AgriRise/">Open Live Website</a></strong>
</p>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement & Solution](#problem-statement--solution)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [How It Works](#how-it-works)
- [Architecture](#architecture)
- [Installation & Setup](#installation--setup)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

**AgriRise** (built as a hackathon frontend prototype under `agrivaluehub_vite_plain/` alongside updated UI components in `agririse_vite_updated/` and pitch slides in `AgriRise[1].pptx`) explores a digital **Waste-to-Wealth** platform for rural farmers and biomass/agro-processing businesses.

> **Prototype Note:** This is a frontend-only demo application. Authentication and user records are stored client-side in browser `localStorage`, and marketplace, insurance, orders, and chatbot flows run on local mock data with no backend server connected.

---

## Problem Statement & Solution

| Problem | Proposed Solution |
| --- | --- |
| Agricultural residue and farm waste are often discarded or burned due to limited visibility into buyers. | Provide a structured **Marketplace** where farmers can list farm waste quantities and businesses can connect as buyers. |
| Smallholder farmers face fragmented workflows for orders, risk coverage, and guidance. | Combine **Orders / Transactions**, a **Micro-Insurance (Demo)** view, a **Dashboard**, and a **rule-based Chatbot** in a single web interface. |

---

## Key Features

- **Home & Hero Section** — Introduces the *Waste → Wealth* value proposition, Problem → Solution comparison, and a 3-step *How It Works* walkthrough.
- **Role-Based Demo Authentication** — Supports **Farmer** (name, email, phone, village, waste quantity in kg) and **Business** (company, contact, email, location, capacity in kg) registration, login, and profile logout using `localStorage`.
- **Marketplace** — Interface for browsing and listing agricultural waste and buyer demand.
- **Micro-Insurance (Demo)** — Interactive demonstration of micro-insurance options for agricultural stakeholders.
- **Orders / Transactions** — Demo transaction tracking view.
- **Rule-Based Chatbot Widget** — Built-in assistant widget (`ChatbotWidget` in `agrivaluehub_vite_plain/src/App.jsx`) providing scripted guidance responses.
- **Dashboard View** — Consolidated overview screen for the prototype flows.

---

## Technology Stack

Verified from `agrivaluehub_vite_plain/package.json`:

- **Frontend:** React `^18.2.0`, React DOM `^18.2.0`
- **Build Tool & Dev Server:** Vite `^4.0.0`
- **Styling:** Plain CSS (`src/styles.css`)
- **State / Demo Persistence:** Browser `localStorage`
- **Presentation Deck:** PowerPoint (`AgriRise[1].pptx`)

---

## How It Works

1. Users open the Vite-served single-page React app (`index.html` → `src/main.jsx` → `src/App.jsx`).
2. Navigation buttons in `Header` switch between sections/views such as Home, Marketplace, Micro-Insurance, Orders, Dashboard, Login, Register, and Profile.
3. Registration writes a demo user object to `localStorage` under `agririse_users` and sets the active session under `agririse_current_user`.
4. The floating chatbot matches user text against rule-based replies directly in the browser.

---

## Architecture

```mermaid
flowchart LR
    U[User: Farmer / Business] --> UI[React 18 SPA - App.jsx]
    UI --> NAV[Header Navigation]
    UI --> AUTH[Demo Auth: Register / Login / Profile]
    UI --> MKT[Marketplace & Orders Views]
    UI --> INS[Micro-Insurance Demo]
    UI --> BOT[Rule-Based Chatbot Widget]
    AUTH --> LS[(Browser localStorage)]
```

---

## Installation & Setup

**Prerequisites:** Node.js (v16+) and npm.

```bash
git clone https://github.com/anushka10-18/AgriRise.git
cd AgriRise/agrivaluehub_vite_plain
npm install
```

---

## Running Locally

```bash
# Start the Vite development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## Project Structure

```text
AgriRise/
├── AgriRise[1].pptx                  # Project presentation deck
├── LICENSE                           # MIT License
├── README.md                         # Project documentation
├── docs/
│   └── banner.svg                    # Repository banner
├── agrivaluehub_vite_plain/          # Runnable Vite + React 18 prototype
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md                     # Original prototype notes
│   └── src/
│       ├── App.jsx                   # Single-file UI, views, demo auth & chatbot
│       ├── logo.png
│       ├── main.jsx                  # React entry point
│       └── styles.css                # Plain CSS styling
└── agririse_vite_updated/            # Updated UI source iteration
    ├── package-lock.json
    └── src/
        ├── App.jsx
        └── styles.css
```

---

## Future Improvements

- Consolidate `agrivaluehub_vite_plain/` and `agririse_vite_updated/` into a single unified application folder.
- Replace `localStorage` demo auth with a real backend API, password hashing, and database persistence.
- Add real buyer–farmer matching, geolocation filtering, and verified transaction workflows.
- Integrate a live payment gateway and real insurance partner APIs.

---

## Contributing

Contributions, bug reports, and suggestions are welcome:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m "Add your feature"`).
4. Push to your branch (`git push origin feature/your-feature`).
5. Open a Pull Request.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
