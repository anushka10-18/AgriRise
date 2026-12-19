
# AgriRise Hub - Frontend Prototype (Plain React + CSS)

This is a simple React (Vite) frontend prototype for **AgriRise Hub** (Waste → Wealth). It includes:
- Home / Hero
- Marketplace (list waste + buyers)
- Micro-insurance demo
- Orders / Transactions
- Chatbot (rule-based demo)
- Dashboard

## What's in this package
- `index.html` - entry HTML
- `src/main.jsx` - React entry
- `src/App.jsx` - main app (single-file)
- `src/styles.css` - plain CSS styles
- `package.json` - npm scripts (Vite)

---

## Option A — Run locally with VS Code (recommended for offline)
Prerequisites: Node.js (v16+), npm.

1. Open terminal in project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```
4. Open the provided local URL (http://localhost:5173) in your browser.

This is ready to use in VS Code. You can edit `src/App.jsx` and the page will hot-reload.

---

## Option B — Run online via CodeSandbox / Replit (no install)
1. Open https://codesandbox.io/s/ and choose **Create Sandbox** → **React (Vite)**.
2. Replace the sandbox files with the contents of `src/` and `index.html`, and `package.json`.
3. The sandbox will auto-run and give you a live link to share.

**Tip:** If you prefer, simply create a new React sandbox and paste `src/App.jsx` + `src/styles.css` into the default files.

---

## Notes for Hackathon
- This is a frontend-only demo. For real product, wire up backend APIs for authentication, payments, buyer matchmaking, and insurance integrations.
- I included simple mock data in `src/App.jsx` to demo flows quickly.

Good luck at Villagethon! If you want, I can:
- Convert this into a Tailwind version.
- Create a zipped package with instructions (already included).
- Generate a single-slide PPT summary.

