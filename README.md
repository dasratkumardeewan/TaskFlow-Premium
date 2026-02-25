<div align="center">

# ✦ TaskFlow

### A Premium, Production-Ready To-Do Web Application

<br/>

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![LocalStorage](https://img.shields.io/badge/LocalStorage-4A90E2?style=for-the-badge&logo=databricks&logoColor=white)](#)

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen?style=flat-square)](#)
[![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=flat-square)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-orange?style=flat-square)](CONTRIBUTING.md)
[![No Dependencies](https://img.shields.io/badge/Dependencies-Zero-success?style=flat-square)](#)
[![Code Style](https://img.shields.io/badge/Code%20Style-Clean%20%26%20Modular-purple?style=flat-square)](#)

<br/>

> *A feature-rich, beautifully designed productivity application — built with zero frameworks, zero dependencies, and zero compromises.*

<br/>

[✦ Live Demo](#) &nbsp;·&nbsp; [Report Bug](https://github.com/yourusername/taskflow/issues) &nbsp;·&nbsp; [Request Feature](https://github.com/yourusername/taskflow/issues)

</div>

---

## 📌 Project Overview

**TaskFlow** is a modern, fully responsive To-Do List web application engineered with pure HTML5, CSS3, and Vanilla JavaScript. Built as a portfolio-grade project, it demonstrates that world-class UI/UX and robust functionality do not require heavy frameworks or bloated dependencies.

### 🎯 Purpose

The primary goal of TaskFlow is to prove that thoughtful architecture, disciplined code organization, and deliberate design choices can produce a production-quality SaaS-caliber experience using only the web's native technologies. This project serves as both a practical productivity tool and a showcase of frontend engineering craft.

### ✨ Key Highlights

- **Zero dependencies** — No npm, no webpack, no frameworks. Pure browser-native code.
- **Glassmorphism UI** — Premium dark/light theme with translucent surfaces, warm amber accents, and editorial typography.
- **Fully modular JS** — Organized into distinct modules: `State`, `Storage`, `TaskFactory`, `Filters`, `Renderer`, `Actions`, `DragDrop`, and `EventBus`.
- **Persistent data** — All tasks, preferences, and theme state survive page refreshes via LocalStorage.
- **Accessibility-first** — Semantic HTML, ARIA attributes, keyboard navigation, and screen-reader support.
- **Mobile-first design** — Responsive from 320px to 4K with a collapsible sidebar and adaptive layout.

### 👤 Target Users

| User Type | Use Case |
|-----------|----------|
| 🧑‍💻 Developers | Portfolio project demonstrating clean Vanilla JS architecture |
| 🎨 Designers | Reference for glassmorphism UI patterns and micro-interactions |
| 📋 Productivity Users | Daily task management with priorities, categories, and deadlines |
| 🎓 Students | Learning resource for DOM manipulation, event delegation, and LocalStorage |

---

## ✨ Features

### 🟢 Basic Features

| Feature | Description |
|---------|-------------|
| **Add Task** | Quickly add tasks via the input field with Enter key support or click. Empty submissions are gracefully rejected with a shake animation and toast notification. |
| **Edit Task** | Inline task editing triggered by double-clicking the task title or the edit button. Changes are saved on blur or Enter; cancelled cleanly with Escape. |
| **Delete Task** | Each task includes a delete action that triggers a confirmation modal before permanent removal, preventing accidental data loss. |
| **Complete Task** | Toggle task completion with an animated checkmark. Completed tasks are visually differentiated with strikethrough text and reduced opacity. |
| **Empty Task Prevention** | Input validation blocks empty or whitespace-only tasks from being created, with user feedback via animated shake and a toast message. |
| **Task Counters** | A live stats panel in the sidebar displays Total, Pending, and Completed counts — updated reactively on every state change. |
| **LocalStorage Persistence** | All tasks are serialized to JSON and stored in the browser's LocalStorage. Theme preferences are also persisted independently. |

---

### 🔵 Intermediate Features

| Feature | Description |
|---------|-------------|
| **Filter: All / Active / Done** | Tab-based filter system to view all tasks, only active (incomplete) tasks, or only completed tasks. The active filter is visually highlighted with an amber accent. |
| **Live Search** | Real-time search across task titles, tags, and categories as the user types. Results update instantly with no debounce lag for snappy responsiveness. |
| **Due Dates** | Attach a due date to any task. The UI computes overdue status, shows "Due today" / "Due in Nd" indicators with color-coded urgency badges. |
| **Priority Levels** | Three priority levels — Low 🟢, Medium 🟡, High 🔴 — each with a distinct color-coded left border on the task card and a labeled priority badge. |
| **Drag & Drop Reordering** | Native HTML5 drag-and-drop allows tasks to be reordered intuitively. Drop targets are highlighted with an amber border during drag-over. The new order is immediately persisted. |
| **Smooth Animations** | Tasks slide in on creation with a keyframe animation, slide out on deletion, and feature hover lift effects — creating a polished, app-like feel. |

---

### 🔴 Advanced Features

| Feature | Description |
|---------|-------------|
| **Categories** | Five built-in categories (Work, Personal, Health, Finance, Other), each with a distinct color dot. The sidebar shows per-category task counts and enables one-click category filtering. |
| **Tags** | Add comma-separated freeform tags to any task. Tags appear as styled amber badges on the task card and are included in the live search index. |
| **Subtasks** | Each task supports an unlimited number of subtasks, managed via a dedicated modal. A mini progress bar on the task card visualizes subtask completion at a glance. |
| **Progress Bar** | A global progress bar in the sidebar displays the percentage of completed tasks, animating smoothly as tasks are completed or added. |
| **Sort Options** | Sort tasks by Default order, Priority (High → Low), Due Date (soonest first), Alphabetical (A → Z), or Creation Date (Newest first). |
| **Bulk Actions** | "Clear Done" removes all completed tasks in one click. "Delete Selected" allows multi-select checkboxes on each card for batch deletion with a single confirmation. |
| **Keyboard Shortcuts** | `Enter` to add a task, `Esc` to cancel editing or close modals, `Ctrl+F` to focus search, `Ctrl+D` to toggle dark/light mode. |
| **Confirmation Modal** | All destructive actions (single delete, bulk delete) are gated behind a custom animated modal, never relying on the browser's native `confirm()`. |
| **Toast Notifications** | Non-blocking toast messages provide feedback for every user action — task added, deleted, updated, completed — with auto-dismiss after 2.4 seconds. |
| **Dark / Light Mode** | Full theme system toggled via a button in the sidebar. The theme is applied with CSS custom properties and persisted to LocalStorage between sessions. |

---

## 🎨 UI/UX Highlights

### Design Philosophy

TaskFlow is built on a **refined minimalism with intentional warmth** design philosophy. The core palette is a near-black dark surface (`#0d0d0f`) contrasted with warm amber (`#f59e0b`) as the sole accent color, creating a premium editorial feel reminiscent of high-end productivity SaaS tools.

Every visual decision is intentional:
- **Glassmorphism surfaces** — translucent card backgrounds with `backdrop-filter: blur()` create depth without noise.
- **Typography pairing** — `Playfair Display` (serif, editorial) for headings and logos paired with `DM Sans` (humanist sans-serif) for body text creates a sophisticated contrast.
- **Color-coded priority** — Low/Medium/High priorities map to green/amber/red, a universal mental model requiring zero explanation.
- **Micro-interactions** — The `+` add button rotates 90° on hover, the logo icon slowly spins, and checkboxes pop with a scale animation — small details that signal craft.

### Responsiveness

TaskFlow is built **mobile-first** using a fluid layout system:

| Breakpoint | Layout |
|------------|--------|
| `< 700px` | Sidebar hidden, accessible via hamburger menu with overlay. Single-column task list. |
| `700px – 900px` | Sidebar visible but compact. Adjusted padding and content width. |
| `> 900px` | Full sidebar pinned at 280px. Main content centered with max-width for readability. |

### Animations & Transitions

All animations use `cubic-bezier(0.4, 0, 0.2, 1)` — the Material Design standard easing curve — for smooth, physically-plausible motion:

- **Task entry** — `slideIn` keyframe with opacity + Y-axis translate + scale
- **Task deletion** — `slideOut` keyframe with X-axis translate + opacity fade
- **Modal open** — `modalIn` with scale + opacity using a spring-like `cubic-bezier(0.34, 1.56, 0.64, 1)`
- **Progress bar** — Smooth 500ms width transition
- **Theme toggle** — All color properties transition simultaneously via CSS custom properties
- **Toast** — Slide up from bottom using `translateY` transform

### Dark / Light Mode

The theme system is powered entirely by CSS custom properties scoped to `[data-theme="dark"]` and `[data-theme="light"]` attributes on the `<html>` element:

- Switching themes requires a single attribute change on one DOM element
- All 20+ color variables update instantly with a smooth CSS transition
- Theme preference is saved to LocalStorage and restored on every page load
- `color-scheme` property ensures native elements (date pickers, scrollbars) match the active theme

---

## 🛠️ Tech Stack

| Technology | Role | Details |
|------------|------|---------|
| **HTML5** | Structure | Semantic elements, ARIA roles, `<dialog>`-pattern modals, `draggable` attributes |
| **CSS3** | Styling & Animation | Custom properties, Flexbox, Grid, `backdrop-filter`, `@keyframes`, `cubic-bezier` transitions |
| **Vanilla JavaScript ES6+** | Logic & Interactivity | Modules, `async/await`, arrow functions, destructuring, template literals, `Array` methods |
| **LocalStorage API** | Persistence | JSON serialization of task objects and theme preference |
| **HTML5 Drag & Drop API** | Reordering | Native `dragstart`, `dragover`, `drop` events with visual feedback |
| **Google Fonts** | Typography | `Playfair Display`, `DM Sans`, `DM Mono` — loaded via `<link>` with `preconnect` optimization |

> **No build tools. No bundlers. No transpilers.** Open `index.html` in a browser and it works.

---

## 📂 Project Structure

```
taskflow/
│
├── index.html                 # Main HTML entry point — semantic, accessible markup
│
├── css/
│   └── style.css              # All styles — tokens, themes, components, animations
│
├── js/
│   └── app.js                 # Full application logic — modular, well-commented
│
└── README.md                  # Project documentation (you are here)
```

### JavaScript Architecture (inside `app.js`)

```
app.js
│
├── MODULE: State              # Central reactive state object
├── MODULE: Storage            # LocalStorage read/write abstraction
├── MODULE: TaskFactory        # Task object constructor with unique ID generation
├── MODULE: Dom                # Cached DOM element references
├── MODULE: Toast              # Non-blocking notification system
├── MODULE: Modal              # Promise-based confirmation dialog
├── MODULE: Theme              # Dark/light mode with persistence
├── MODULE: Filters            # Task filtering and multi-criteria sorting
├── MODULE: Renderer           # All DOM rendering (list, stats, subtasks)
├── MODULE: Actions            # All CRUD operations and user actions
├── MODULE: DragDrop           # HTML5 drag-and-drop reordering
├── MODULE: EventBus           # Centralized event delegation
└── MODULE: App                # Bootstrap and initialization
```

---

## ⚙️ Installation & Usage

No installation required. TaskFlow runs entirely in the browser.

### Option 1 — Open Directly

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/taskflow.git

# 2. Navigate into the project folder
cd taskflow

# 3. Open in your browser
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Option 2 — Serve Locally (Recommended)

For the best experience (especially for Google Fonts), serve the project over HTTP:

```bash
# Using Python (built-in, no install needed)
python3 -m http.server 3000

# Using Node.js (if installed)
npx serve .

# Using VS Code
# Install the "Live Server" extension → Right-click index.html → "Open with Live Server"
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Option 3 — Deploy to GitHub Pages

```bash
# 1. Push to a GitHub repository
git init
git add .
git commit -m "feat: initial TaskFlow release"
git remote add origin https://github.com/yourusername/taskflow.git
git push -u origin main

# 2. Go to Repository → Settings → Pages
# 3. Set Source: "Deploy from branch" → main → / (root)
# 4. Your app will be live at: https://yourusername.github.io/taskflow/
```

### Keyboard Shortcuts Reference

| Shortcut | Action |
|----------|--------|
| `Enter` | Add task (when input is focused) |
| `Esc` | Cancel inline edit / Close modals |
| `Ctrl + F` | Focus the search input |
| `Ctrl + D` | Toggle Dark / Light mode |
| `Double-click` title | Begin inline task editing |

---

## 📸 Screenshots

### Dark Mode — Main View
```
┌─────────────────────────────────────────────────────────────────┐
│  ✦ TaskFlow                                        [☀ Toggle]   │
│  ─────────────────────────────────────────────────────────────  │
│  [Total: 8]  [Pending: 5]  [Done: 3]                            │
│  Progress ████████░░░░░░  38%                                   │
│                                                                  │
│  ● All Tasks (8)      ● Work (3)      ● Personal (2)            │
│                                                                  │
│  ┌─ What needs to be done? ─────────────────────── [+] ──────┐  │
│  │ ⚡ Medium ▾  |  Work ▾  |  📅 Date  |  Tags               │  │
│  └─────────────────────────────────────────────────────────── ┘  │
│                                                                  │
│  [⌕ Search…]    [All] [Active] [Done]    [Sort ▾]              │
│                                                                  │
│  ┌─ Task Card ──────────────────────────────────────── ✎ ✕ ─┐  │
│  │ ⠿  ☐  ○  Design new landing page                          │  │
│  │        [high] [work] 📅 Due today  #design #ux             │  │
│  │        ██░░░ 1/3 subtasks                                  │  │
│  └──────────────────────────────────────────────────────────── ┘  │
└─────────────────────────────────────────────────────────────────┘
```

> **📸 Note for contributors:** Replace this section with actual screenshots.
> Recommended dimensions: 1440×900 (desktop), 390×844 (mobile).

### Light Mode — Task with Subtasks Modal

> *Screenshot placeholder — See `/screenshots/light-subtasks.png`*

### Mobile View — Sidebar Open

> *Screenshot placeholder — See `/screenshots/mobile-sidebar.png`*

---

## 🚀 Future Improvements

The following enhancements are planned for future versions of TaskFlow:

### 🔧 Technical Roadmap

| Feature | Priority | Description |
|---------|----------|-------------|
| **PWA Support** | High | Add `manifest.json` and a Service Worker for offline-first functionality and installability on mobile home screens. |
| **Backend Integration** | High | REST API integration (Node.js + Express or Supabase) to sync tasks across devices. |
| **User Authentication** | High | OAuth2 login (Google, GitHub) so tasks are tied to a user account rather than a browser. |
| **Cloud Storage Sync** | Medium | Real-time sync via Firebase Firestore or Supabase, with conflict resolution for multi-device use. |
| **Recurring Tasks** | Medium | Support for daily / weekly / monthly recurring tasks with automatic regeneration. |
| **Task Notes / Rich Text** | Medium | Expand task bodies to support markdown notes using a lightweight renderer. |
| **Notifications / Reminders** | Medium | Browser Push Notifications via the Web Notifications API for due date reminders. |
| **Import / Export** | Low | Export tasks as CSV or JSON; import from popular apps (Todoist, Notion). |
| **Collaborative Lists** | Low | Shared task lists with real-time updates and assignee support. |
| **Analytics Dashboard** | Low | Weekly/monthly productivity insights — tasks completed per day, priority distribution charts. |

---

## 📊 Performance & Optimization

TaskFlow is engineered for performance from the ground up, despite containing zero build-step optimizations.

### Code Organization

The JavaScript is structured as a **single-file module system** with clearly delineated sections. Each module has a single responsibility, making the codebase easy to navigate, test, and extend. The `EventBus` module centralizes all event binding, eliminating the need to re-attach listeners on re-renders.

### Event Delegation

Rather than attaching individual event listeners to each task card (which would create memory pressure as tasks are added and removed), TaskFlow uses **event delegation** on static parent containers:

```javascript
// One listener handles clicks for ALL task cards — past, present, and future
Dom.taskList.addEventListener('click', (e) => {
  const card = e.target.closest('.task-card');
  const action = e.target.closest('[data-action]')?.getAttribute('data-action');
  if (action === 'toggle') Actions.toggleTask(id);
  if (action === 'delete') Actions.deleteTask(id);
  // ...
});
```

### Efficient DOM Updates

The `Renderer.renderList()` function reconstructs the task list from scratch on each state change using `innerHTML = ''` followed by `appendChild` calls per visible task. This approach:
- Avoids complex diffing algorithms
- Ensures state and UI are always perfectly synchronized
- Leverages the browser's optimized batch rendering when DOM mutations are grouped

### LocalStorage Handling

All LocalStorage operations are isolated in the `Storage` module with `try/catch` error handling to gracefully degrade if storage is unavailable (private browsing, storage quota exceeded). Tasks are serialized as a single JSON array under one key, minimizing read/write operations.

### Asset Optimization

- Google Fonts are loaded with `<link rel="preconnect">` and `crossorigin` attributes for faster DNS resolution and connection establishment.
- No external JavaScript libraries are loaded — the total JS payload is the single `app.js` file (~12KB unminified).
- CSS uses `will-change: transform` implicitly via GPU-composited `transform` and `opacity` animations, keeping animations off the main thread.

---

## 🧠 Learning Outcomes

Building TaskFlow provided hands-on practice with the following frontend engineering concepts:

**JavaScript**
- Modular code organization without ES modules (IIFE-style pattern)
- Event delegation for efficient, scalable event handling
- `async/await` with Promises for modal confirmation flows
- Array methods (`filter`, `find`, `map`, `sort`, `findIndex`) for data transformation
- Factory functions and plain data objects as an alternative to class-based architecture
- Defensive programming with `try/catch` for Storage access

**CSS**
- CSS Custom Properties (variables) as a full theming system
- Glassmorphism effects with `backdrop-filter: blur()` and `rgba` backgrounds
- Complex keyframe animations with `cubic-bezier` easing
- Responsive layout with Flexbox and CSS Grid
- `data-theme` attribute-based theming without JavaScript class toggling
- `color-scheme` property for native element theming

**HTML & Browser APIs**
- Semantic HTML5 with ARIA roles for accessibility
- HTML5 Drag & Drop API for native reordering
- LocalStorage API for persistent client-side data
- `data-*` attributes as a clean DOM-to-logic communication layer

**Software Design**
- Separation of concerns: data, rendering, and events in distinct modules
- Reactive state management pattern without a framework
- Confirmation patterns for destructive actions
- Toast / notification systems for user feedback

---

## 🤝 Contributing

Contributions are warmly welcomed! TaskFlow is an open project and PRs are encouraged.

### How to Contribute

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork locally
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow

# 3. Create a feature branch
git checkout -b feature/your-feature-name

# 4. Make your changes
# → Follow the existing code style and module structure
# → Comment new modules and functions
# → Test in both dark and light mode
# → Test at mobile (375px), tablet (768px), and desktop (1440px) widths

# 5. Commit with a clear message
git commit -m "feat: add recurring task support"

# 6. Push and open a Pull Request
git push origin feature/your-feature-name
```

### Contribution Guidelines

- **Discuss first** — For large features, open an Issue before coding to align on approach.
- **Vanilla only** — No frameworks, libraries, or build tools. Keep the zero-dependency spirit.
- **Code style** — Follow the existing module pattern. Each module should have a single, clear responsibility.
- **Comments** — Comment new modules, non-obvious logic, and any browser-compatibility considerations.
- **Accessibility** — All interactive elements must be keyboard accessible with appropriate ARIA attributes.
- **Responsive** — Changes must be tested at all three breakpoints (mobile, tablet, desktop).

### Reporting Bugs

Please use the [GitHub Issues](https://github.com/yourusername/taskflow/issues) tracker. Include:
- Browser and OS version
- Steps to reproduce
- Expected vs. actual behavior
- Screenshot or screen recording (if applicable)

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
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

See the full [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with care, zero dependencies, and a lot of ☕**

<br/>

[![GitHub Stars](https://img.shields.io/github/stars/yourusername/taskflow?style=social)](https://github.com/yourusername/taskflow)
[![GitHub Forks](https://img.shields.io/github/forks/yourusername/taskflow?style=social)](https://github.com/yourusername/taskflow/fork)
[![GitHub Watchers](https://img.shields.io/github/watchers/yourusername/taskflow?style=social)](https://github.com/yourusername/taskflow)

<br/>

*If TaskFlow helped you or impressed you, consider giving it a ⭐ — it helps others discover the project.*

<br/>

**[⬆ Back to top](#-taskflow)**

</div>