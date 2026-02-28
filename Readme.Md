<div align="center">

<img src="favicon.svg" width="64" height="64" alt="TaskFlow Logo" />

# TaskFlow

### A Production-Grade, Zero-Dependency Productivity Application

**Built with pure HTML5 · CSS3 · Vanilla JavaScript ES6+**

---

[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b.svg?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/Version-2.0.0-blue?style=flat-square)](#)
[![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen?style=flat-square)](#)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-success?style=flat-square)](#)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-90%2B-orange?style=flat-square)](#performance-optimizations)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-blueviolet?style=flat-square)](CONTRIBUTING.md)

<br/>



</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Folder Structure](#-folder-structure)
- [Installation Guide](#-installation-guide)
- [Performance Optimizations](#-performance-optimizations)
- [Security Considerations](#-security-considerations)
- [Deployment Guide](#-deployment-guide)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🧭 Overview

**TaskFlow v2.0** is a feature-rich, enterprise-grade task management application engineered with zero third-party dependencies. It demonstrates that a production-quality SaaS experience — complete with modular architecture, accessibility compliance, data validation, undo/redo, import/export, and a polished UI system — can be delivered using only the web platform's native capabilities.

Every architectural decision prioritises **maintainability**, **performance**, and **scalability**. The codebase is structured to the same standard expected in a professional team environment: separation of concerns, immutable state management, centralised event delegation, and a validated, versioned persistence layer.

> Built to impress — in code quality, not just appearance.

---

## 🚀 Live Demo

| Environment | URL |
|-------------|-----|
| 🟢 Production | [https://task-flow-premium-etspplmi0-dasrats-projects.vercel.app/](https://task-flow-premium-etspplmi0-dasrats-projects.vercel.app/) |

---

## ✨ Features

### 🟢 Core Task Management
- **Create tasks** with title, priority level, category, due date, and tags
- **Inline edit** tasks via double-click or the edit button
- **Delete tasks** with a confirmation modal to prevent accidental loss
- **Mark complete / incomplete** with animated toggle and visual feedback
- **Subtasks** — nested task management with per-task progress tracking

### 🔵 Organisation & Filtering
- **Filter by status** — All, Active, Completed
- **Filter by category** — Work, Personal, Health, Finance, Other
- **Live search** — real-time search across titles, tags, and categories (debounced 250ms)
- **Sort tasks** — by Default, Priority, Due Date, Alphabetical, or Newest
- **Priority levels** — Low, Medium, High with colour-coded visual indicators
- **Drag & drop reordering** — native HTML5 API with ghost preview and drop-zone highlighting

### 🟡 Data & Persistence
- **LocalStorage persistence** — all tasks and preferences survive page refreshes
- **Versioned storage** — schema versioning for safe future migrations
- **Corrupt data recovery** — automatic backup and reset on malformed data
- **Export to JSON** — download all tasks as a timestamped `.json` file
- **Import from JSON** — paste or upload a file; validates and deduplicates before merging
- **Undo / Redo** — 10-level undo stack with `Ctrl+Z` support and inline toast undo

### 🎨 UI / UX
- **Dark & Light mode** — system preference detection + manual toggle, persisted to storage
- **Animated loading screen** — smooth fade-out on app ready
- **Toast notification system** — multi-instance, typed (success / error / info), with undo action
- **Promise-based confirmation modal** — replaces native `confirm()`, fully accessible
- **Context-aware empty states** — different messages for search, filter, category, and blank slate
- **Micro-interactions** — hover lifts, spring animations, animated checkmarks, counter pops
- **Custom scrollbar** — styled to match theme
- **Progress bar** — live completion percentage in the sidebar

### ♿ Accessibility
- Semantic HTML5 throughout (`<main>`, `<nav>`, `<aside>`, `<header>`, `<section>`)
- Full ARIA attribute coverage (`aria-label`, `aria-live`, `aria-pressed`, `aria-expanded`, `role`)
- Skip-to-content link for keyboard users
- Modal focus trap — keyboard navigation stays inside open dialogs
- Focus restoration after modal close
- `prefers-reduced-motion` media query disables all animations for users who need it
- All interactive elements reachable and operable by keyboard alone

### ⌨️ Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| `Enter` | Add task |
| `Esc` | Cancel edit / Close modal |
| `Ctrl + F` | Focus search |
| `Ctrl + Z` | Undo last action |
| `Ctrl + Shift + T` | Toggle dark/light mode |
| `Double-click` | Begin inline task edit |

### 📱 Responsive Design
- Mobile-first layout — designed for 320px and up
- Collapsible sidebar with hamburger menu on mobile
- Adaptive grid for task metadata inputs
- Touch-friendly tap targets throughout

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Markup** | HTML5 | Semantic structure, ARIA, SEO meta tags |
| **Styling** | CSS3 | Custom properties, Flexbox, Grid, Keyframes |
| **Logic** | Vanilla JavaScript ES6+ | Modules, async/await, Promises, Array methods |
| **Persistence** | LocalStorage API | Client-side data storage with versioning |
| **Drag & Drop** | HTML5 DnD API | Native task reordering |
| **Typography** | Google Fonts | Syne (display) · DM Sans (body) · JetBrains Mono |
| **Icons** | Inline SVG | Zero external icon library dependency |
| **Deployment** | GitHub Pages / Netlify | Static hosting with custom headers |
| **PWA** | Web App Manifest | Installable on mobile home screens |

> No npm. No webpack. No React. No build step. Open `index.html` — it works.

---

## 🏗️ Project Architecture

TaskFlow uses a **hand-rolled modular architecture** that mirrors the concerns you'd find in a framework-based SPA — without the framework.

### Design Principles

- **Single Responsibility** — each module owns exactly one concern
- **Immutable State** — state is never mutated directly; all changes go through `State.set()`
- **Unidirectional Data Flow** — `Events → Actions → State → Renderer`
- **Event Delegation** — a single listener per container handles all dynamic children
- **Centralised DOM** — all `querySelector` calls live in `dom.js`, nowhere else
- **Pure Utilities** — `helpers.js` and `validator.js` have zero side effects

### Data Flow Diagram

```
User Interaction
      │
      ▼
  events.js  ──────────────────────────────────────────────────────┐
  (delegated listeners)                                             │
      │                                                             │
      ▼                                                             ▼
  actions.js                                                   modal.js
  (business logic)                                             toast.js
      │                                                        theme.js
      ├── validates via ── validator.js
      │
      ├── reads/writes ── state.js ──── undo stack
      │                      │
      │                      └── storage.js ── localStorage
      │
      └── triggers ──────── renderer.js
                                │
                                ├── filters.js  (pure transform)
                                ├── helpers.js  (pure utilities)
                                └── dom.js      (element refs)
```

### Module Dependency Map

```
helpers.js        (no deps)
validator.js      (helpers)
state.js          (helpers)
storage.js        (helpers, validator)
dom.js            (no deps)
toast.js          (dom, helpers)
modal.js          (dom)
theme.js          (dom, state, storage)
filters.js        (state, helpers)
renderer.js       (dom, state, helpers, filters, dragdrop)
actions.js        (dom, state, storage, helpers, validator, toast, modal, renderer)
dragdrop.js       (state, storage, renderer)
events.js         (dom, state, actions, theme, helpers, modal)
app.js            (all modules — bootstrap only)
```

---

## 📂 Folder Structure

```
taskflow/
│
├── index.html                  # App shell — semantic HTML, meta tags, script loading
├── 404.html                    # Styled 404 error page
├── manifest.json               # PWA web app manifest
├── netlify.toml                # Netlify deploy config (headers, redirects, caching)
├── LICENSE                     # MIT License
├── README.md                   # This file
│
├── assets/
│   └── favicon.svg             # SVG favicon — scales perfectly at any size
│
├── css/
│   ├── tokens.css              # 🎨 Design tokens — every variable in one place
│   ├── base.css                # 📐 Reset, typography, button system, utilities
│   ├── layout.css              # 🏠 Sidebar, main content, stats, progress, nav
│   ├── components.css          # 🧩 Task cards, modals, toast, search, empty state
│   ├── animations.css          # 🎬 Keyframes, transitions, reduced-motion override
│   └── responsive.css          # 📱 Breakpoints: 960px · 720px · 400px
│
└── js/
    ├── app.js                  # 🚀 Bootstrap — init order, error boundary, loader
    │
    ├── utils/
    │   ├── helpers.js          # 🔧 Pure utils: uid, escHtml, debounce, formatDate
    │   └── validator.js        # ✅ Input + storage validation, data sanitization
    │
    └── modules/
        ├── state.js            # 🗃️  Immutable central state + 10-level undo stack
        ├── storage.js          # 💾 Versioned localStorage + export/import
        ├── dom.js              # 🔗 Cached DOM references — single source of truth
        ├── toast.js            # 🔔 Multi-instance typed notifications + undo CTA
        ├── modal.js            # 🪟 Promise-based dialog with focus trap
        ├── theme.js            # 🌗 Dark/light + system preference detection
        ├── filters.js          # 🔍 Pure filter/sort pipeline (category→status→search→sort)
        ├── renderer.js         # 🖼️  DocumentFragment batching, context empty states
        ├── actions.js          # ⚡ All CRUD + subtasks + undo + import/export
        ├── dragdrop.js         # ↕️  HTML5 DnD with immutable reorder
        └── events.js           # 📡 Centralised event delegation hub
```

---

## ⚙️ Installation Guide

### Prerequisites

| Requirement | Details |
|-------------|---------|
| Modern browser | Chrome 90+ · Firefox 88+ · Safari 14+ · Edge 90+ |
| Web server | Any — Python, Node, or VS Code Live Server |
| Git | For cloning the repository |

> No Node.js, npm, or build tools required.

### Step 1 — Clone the Repository

```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

### Step 2 — Verify the Folder Structure

Ensure the files are in their correct subdirectories before running:

```
taskflow/
├── index.html
├── assets/favicon.svg
├── css/(tokens · base · layout · components · animations · responsive).css
└── js/app.js + js/utils/ + js/modules/
```

### Step 3 — Serve Locally

Choose any method:

```bash
# Option A — Python (no install needed)
python3 -m http.server 3000

# Option B — Node.js
npx serve .

# Option C — VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```

### Step 4 — Open in Browser

```
http://localhost:3000
```

> ⚠️ Do **not** open `index.html` directly via `file://` — Google Fonts won't load over the `file:` protocol. Always serve over HTTP.

---

## 🔐 Environment Variables

TaskFlow is a **fully client-side application** with no backend server, so no environment variables are required.

If you extend the project with a backend (see [Future Improvements](#-future-improvements)), create a `.env` file:

```env
# Example — for a future Node.js backend
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/taskflow
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=production
```

```bash
# Never commit .env to version control
echo ".env" >> .gitignore
```

---

## 🔌 API Endpoints

TaskFlow v2.0 is a **frontend-only SPA** — there is no REST API in the current version.

All data operations are handled client-side via the `Storage` module and the browser's `localStorage` API.

> **Planned:** A REST API is on the roadmap (see [Future Improvements](#-future-improvements)). The table below reflects the intended contract for v3.0.

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/tasks` | Fetch all tasks for the authenticated user | 🔒 JWT |
| `POST` | `/api/tasks` | Create a new task | 🔒 JWT |
| `PUT` | `/api/tasks/:id` | Update a task by ID | 🔒 JWT |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID | 🔒 JWT |
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Login and receive JWT | Public |
| `POST` | `/api/tasks/import` | Bulk import tasks from JSON | 🔒 JWT |

---

## ⚡ Performance Optimizations

### JavaScript
| Technique | Implementation |
|-----------|---------------|
| **Event Delegation** | One listener per container — handles all dynamic children without re-binding |
| **Debounced Search** | `250ms` debounce on the search input — prevents per-keystroke re-renders |
| **DocumentFragment** | Task list rebuilt using a fragment — single reflow per render cycle |
| **Immutable State** | `State.set()` pattern prevents accidental mutation and enables clean diffs |
| **Undo Stack Pruning** | Capped at 10 entries — prevents unbounded memory growth |
| **Module IIFE Pattern** | Each module is an IIFE — no global namespace pollution |

### CSS
| Technique | Implementation |
|-----------|---------------|
| **CSS Custom Properties** | Theme switching via a single `data-theme` attribute — zero JS repaint |
| **GPU-composited Animations** | All animations use `transform` and `opacity` — never `top/left/width` |
| **`prefers-reduced-motion`** | All animations disabled for accessibility — zero layout thrash |
| **Split Stylesheets** | 6 focused CSS files — easier caching, faster future updates |
| **`backdrop-filter`** | Hardware-accelerated glass effect — no canvas or JS overlay needed |

### Loading
| Technique | Implementation |
|-----------|---------------|
| **Font Preconnect** | `<link rel="preconnect">` on Google Fonts — reduces DNS + TCP time |
| **`display=swap`** | Google Fonts with `display=swap` — no invisible text during load |
| **Minimal HTML payload** | No framework runtime, no polyfills, no bundled vendor code |
| **Netlify Cache Headers** | Assets cached for 1 year; HTML/JS/CSS for 24 hours |

### Lighthouse Targets

| Metric | Target |
|--------|--------|
| Performance | ≥ 95 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 90 |

---

## 🔒 Security Considerations

### XSS Prevention
All user-supplied content is escaped before insertion into the DOM via the `Helpers.escHtml()` utility. **No `innerHTML` is ever used with raw user input.**

```javascript
// ✅ Safe — escapes &, <, >, ", '
const safe = Helpers.escHtml(userInput);
element.innerHTML = `<span>${safe}</span>`;

// ❌ Never done
element.innerHTML = userInput;
```

### Data Validation
Every task object loaded from `localStorage` passes through `Validator.sanitizeTask()` before use. Corrupt or malformed data is backed up and reset — it never reaches the UI layer.

```javascript
// All fields validated on load
const tasks = Validator.sanitizeTaskList(JSON.parse(raw));
```

### Storage Hardening
- `localStorage` availability is checked before every operation
- Write failures are caught silently and logged — the app never crashes on quota exceeded
- Storage versioning (`taskflow_version`) enables clean migrations without data loss

### Content Security
- No `eval()` or `new Function()` usage anywhere
- No external JavaScript loaded at runtime (only Google Fonts CSS)
- Netlify headers enforce `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `X-XSS-Protection`

### Input Constraints
- Task title: max `200` characters, whitespace-only rejected
- Tags: max `8` tags, max `30` chars each, sanitised to alphanumeric + `-_`
- Subtask title: max `150` characters
- JSON import: fully validated and sanitised before any state mutation

---

## 🚢 Deployment Guide

### Option A — GitHub Pages (Free, Recommended)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "feat: initial TaskFlow v2.0 release"
git remote add origin https://github.com/yourusername/taskflow.git
git push -u origin main

# 2. Enable GitHub Pages
# → Repository Settings → Pages → Source: Deploy from branch → main → / (root)

# 3. Your app is live at:
# https://yourusername.github.io/taskflow/
```

### Option B — Netlify (Recommended for custom headers)

```bash
# Option 1 — Netlify CLI
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod

# Option 2 — Drag & Drop
# Go to https://app.netlify.com/drop
# Drag your taskflow/ folder onto the page
```

The included `netlify.toml` configures:
- ✅ Custom security headers
- ✅ Aggressive asset caching (1 year for `/assets/`)
- ✅ 404 redirect to `/404.html`

### Option C — Any Static Host

TaskFlow is a plain static site. Upload all files to any host that serves HTML:

```
Vercel · Cloudflare Pages · Firebase Hosting · AWS S3 + CloudFront · Surge.sh
```

```bash
# Surge.sh example (simplest possible deployment)
npm install -g surge
surge ./taskflow your-project-name.surge.sh
```

---

## 📸 Screenshots

> Replace the placeholders below with actual screenshots after deployment.
> Recommended: 1440×900 (desktop), 390×844 (mobile).

### 🌑 Dark Mode — Dashboard

![Dark Mode Dashboard](assets/screenshots/dark-dashboard.png)

### ☀️ Light Mode — Dashboard

![Light Mode Dashboard](assets/screenshots/light-dashboard.png)

### 📱 Mobile View

![Mobile View](assets/screenshots/mobile.png)

### ✅ Subtasks Modal

![Subtasks Modal](assets/screenshots/subtasks.png)

### 📤 Import / Export

![Import Export](assets/screenshots/import-export.png)

---

## 🔭 Future Improvements

| Priority | Feature | Description |
|----------|---------|-------------|
| 🔴 High | **Backend API** | Node.js + Express REST API to sync tasks across devices |
| 🔴 High | **User Authentication** | JWT-based auth with Google OAuth — tasks tied to accounts |
| 🔴 High | **Cloud Sync** | Real-time sync via Supabase or Firebase Firestore |
| 🟡 Medium | **PWA / Offline** | Service Worker + IndexedDB for full offline-first support |
| 🟡 Medium | **Recurring Tasks** | Daily / weekly / monthly task recurrence with auto-regeneration |
| 🟡 Medium | **Rich Text Notes** | Markdown-based notes per task using a lightweight renderer |
| 🟡 Medium | **Push Notifications** | Browser Push API for due date reminders |
| 🟡 Medium | **Collaborative Lists** | Shared task lists with real-time updates and assignees |
| 🟢 Low | **Analytics Dashboard** | Weekly productivity insights and completion trend charts |
| 🟢 Low | **Themes / Accent Colors** | User-selectable accent colour beyond the default amber |
| 🟢 Low | **CSV Import/Export** | Interoperability with Todoist, Notion, and Google Tasks |
| 🟢 Low | **Unit Tests** | Vitest test suite for all utility and module functions |

---

## 🤝 Contributing

Contributions are welcome and appreciated. Please read the guidelines below before opening a PR.

### Getting Started

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow

# 3. Create a feature branch
git checkout -b feature/your-feature-name
# or for a bug fix:
git checkout -b fix/issue-description

# 4. Make your changes, then commit
git add .
git commit -m "feat: add recurring task support"
# Commit types: feat | fix | docs | style | refactor | perf | test | chore

# 5. Push and open a Pull Request
git push origin feature/your-feature-name
```

### Contribution Standards

| Rule | Details |
|------|---------|
| **Zero dependencies** | No npm packages, frameworks, or build tools. Keep it vanilla. |
| **Module pattern** | New logic must live in its own IIFE module in `js/modules/` |
| **No global variables** | All state flows through `state.js` |
| **Accessibility first** | All new UI must be keyboard-accessible with ARIA attributes |
| **Responsive** | Test at 375px, 768px, and 1440px before submitting |
| **Comments** | All new modules and non-obvious logic must be commented |
| **One concern per PR** | Keep pull requests focused — one feature or fix per PR |

### Reporting Bugs

Please use [GitHub Issues](https://github.com/yourusername/taskflow/issues) and include:

- Browser name and version
- Operating system
- Steps to reproduce
- Expected vs. actual behaviour
- Screenshot or screen recording (if helpful)

---

## 📜 License

```
MIT License

Copyright (c) 2025 TaskFlow Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

See the full [LICENSE](LICENSE) file for details.

---

## 👤 Author

<div align="center">

**Your Name**

[![GitHub](https://img.shields.io/badge/GitHub-yourusername-181717?style=flat-square&logo=github)](https://github.com/yourusername)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-yourname-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/yourname)
[![Portfolio](https://img.shields.io/badge/Portfolio-yourwebsite.com-f59e0b?style=flat-square)](https://yourwebsite.com)
[![Email](https://img.shields.io/badge/Email-you@email.com-EA4335?style=flat-square&logo=gmail)](mailto:you@email.com)

</div>

---

<div align="center">

**If TaskFlow helped or impressed you, consider giving it a ⭐**

*It helps others discover the project and motivates continued development.*

<br/>

[![GitHub Stars](https://img.shields.io/github/stars/yourusername/taskflow?style=social)](https://github.com/yourusername/taskflow)
[![GitHub Forks](https://img.shields.io/github/forks/yourusername/taskflow?style=social)](https://github.com/yourusername/taskflow/fork)

<br/>

**[⬆ Back to Top](#taskflow)**

</div>