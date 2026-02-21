# 🚀 Deployment Timer

A sleek, real-time deployment timer built with **Vite**. Displays the exact date and time the app was deployed, along with a live elapsed counter that ticks every second.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

---

## ✨ Features

- **Deployment Timestamp** — Automatically captures the build time via a Vite `define` plugin and displays it in a human-readable format.
- **Live Elapsed Counter** — A ticking counter shows days, hours, minutes, and seconds since the last deployment.
- **Glassmorphism UI** — Frosted-glass card with a blurred, semi-transparent backdrop.
- **Animated Background** — Floating gradient orbs with smooth CSS keyframe animations.
- **Pulsing Status Dot** — A green pulse indicator signalling live status.
- **Responsive Design** — Adapts gracefully to screens below 520 px.
- **Modern Typography** — Uses the [Inter](https://fonts.google.com/specimen/Inter) font family via Google Fonts.

---

## 📸 Preview

> A dark-themed single-page app with a centered glass card showing the deployment date, time, and a live elapsed timer, surrounded by colourful animated orbs.

---

## 🛠️ Tech Stack

| Layer     | Technology           |
|-----------|----------------------|
| Bundler   | Vite 6               |
| Markup    | HTML5                |
| Styling   | Vanilla CSS          |
| Logic     | Vanilla JavaScript   |

---

## 📂 Project Structure

```
demo-react-app/
├── index.html        # Entry HTML with glass-card layout
├── main.js           # Deployment time display & elapsed counter logic
├── style.css         # Full styling — orbs, glass card, typography, responsive
├── vite.config.js    # Injects __DEPLOY_TIMESTAMP__ at build time
├── package.json      # Project metadata & scripts
└── .gitignore        # Standard Vite ignores
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/deployment-timer.git
cd deployment-timer

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Opens a local dev server at `http://localhost:5173` with hot module replacement.

### Production Build

```bash
npm run build
```

Generates optimised static files in the `dist/` directory. The deployment timestamp is baked in at build time.

### Preview Production Build

```bash
npm run preview
```

Serves the `dist/` folder locally so you can verify the production build before deploying.

---

## ⚙️ How It Works

1. **Build-time injection** — `vite.config.js` uses `define` to replace `__DEPLOY_TIMESTAMP__` with the current ISO timestamp at build time.
2. **Date formatting** — `main.js` parses the injected timestamp and renders a locale-formatted date & time.
3. **Elapsed counter** — A `setInterval` loop updates the elapsed time (days, hours, minutes, seconds) every second.

---

## 🌐 Deployment

The `dist/` output is purely static, so you can deploy it anywhere:

- **GitHub Pages** — push `dist/` or use a GitHub Action
- **Netlify / Vercel** — connect the repo; set build command to `npm run build` and publish directory to `dist`
- **AWS S3 + CloudFront** — upload `dist/` to an S3 bucket configured for static hosting

---

## 📄 License

This project is open-source. Feel free to use, modify, and distribute.

---

## 🙏 Acknowledgements

- [Vite](https://vitejs.dev/) — Next-generation frontend tooling
- [Google Fonts — Inter](https://fonts.google.com/specimen/Inter) — Clean, modern typeface
