# 🚀 React Scalable Starter Template

Production-ready React architecture using:

* Vite
* Redux Toolkit
* RTK Query
* Feature-based structure

Designed for real-world scalable applications.

---

## 📦 Tech Stack

* React
* Vite
* Redux Toolkit
* RTK Query

---

## ⚡ Getting Started

### Install

```bash
npm install
```

### Run Dev Server

```bash
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 📁 Project Structure

```
src/
├── app/           # Store + providers
├── routes/        # Routing config
├── features/      # Feature modules
├── components/    # Reusable UI
├── services/      # API layer
├── utils/         # Helpers
├── constants/
├── styles/
└── main.jsx
```

---

## 🧩 Architecture Principles

This template follows **feature-driven architecture**.

Each feature contains:

* API logic
* Redux slice
* UI components
* Hooks
* Pages

This ensures:

* modularity
* scalability
* maintainability
* clean separation of concerns

---

## 🧱 Folder Rules

| Folder     | Purpose          |
| ---------- | ---------------- |
| app        | global setup     |
| features   | business logic   |
| components | reusable UI      |
| services   | API layer        |
| pages      | route screens    |
| utils      | helper functions |

---

## 🔌 API Rules

All network calls must live inside:

```
/services
or
/features/<feature>/api.js
```

Never call APIs directly inside components.

---

## 🧠 Development Workflow

Recommended flow when building features:

```
1. Create feature folder
2. Add API endpoints
3. Add slice if needed
4. Build UI components
5. Create page
6. Connect route
```

---

## 🔐 Environment Variables

All env variables must start with:

```
VITE_
```

Example:

```
VITE_API_URL=http://localhost:5000/api
```

---

## 🏗️ Production Build

```
npm run build
```

Preview:

```
npm run preview
```

---

## 🎯 Goals of This Template

This starter exists to eliminate repetitive setup and enforce scalable architecture from day one.

Focus on:

* building features
* shipping fast
* keeping code maintainable

---

## 📈 Future Extensions

Optional additions:

* authentication system
* role-based routing
* dark mode
* form validation
* i18n support
* testing setup

---

## 👨‍💻 Philosophy

Small apps don’t need architecture.

Serious apps do.

This template is built for serious apps.
