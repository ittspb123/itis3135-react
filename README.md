# itis3135-react

The Home, Introduction, Contract, and About pages of my ITIS3135 course site,
rebuilt in React with Vite and deployed on Vercel.

- Live site: https://itis3135-react.vercel.app/
- Original course site: https://ittspb123.github.io/itis3135/

## How it works

| File | What it does |
|---|---|
| `index.html` | The one HTML page. React fills `<div id="root">`. |
| `src/main.jsx` | Starts React and loads the course stylesheet. |
| `src/App.jsx` | Picks the page for the current address and updates the tab title. |
| `src/router.jsx` | A tiny router: `<Link>` switches pages without reloading; Back/Forward work. |
| `src/components/Header.jsx`, `Footer.jsx` | The shared header and footer, written once and used on every page. |
| `src/pages/*.jsx` | One component per page, plus a "Page Not Found" page. |
| `src/styles/default.css` | Copied unchanged from the course site, so the pages look the same. |
| `public/images/` | Images served as-is (the mascot and my photo). |
| `vercel.json` | Sends every address to `index.html`, so refreshing `/about` works on Vercel. |

## Run it on your computer

```
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173/).
