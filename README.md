# React + TypeScript Stopwatch Application

A highly accurate, performance-optimized Stopwatch application built using **React (Functional Components)** and **TypeScript**. This project serves as a practical implementation of fundamental React hooks (`useState`, `useEffect`, `useRef`) paired with strict compile-time type-safety.

---

# React + TypeScript Stopwatch Application

### 🔗 [Live Production Link](https://stopwatch-app-react.vercel.app/)

A highly accurate, performance-optimized Stopwatch application built using **React (Functional Components)** and **TypeScript**...

---

## 🚀 Key Features & Engineering Patterns

- **Zero-Leak Lifecycle Management:** Utilizes a dedicated cleanup phase inside a `useEffect` hook to explicitly wipe underlying DOM intervals on unmount or pause toggles, protecting the browser thread from memory leaks.
- **Persistent Reference Storage (`useRef`):** Leverages references to store active interval IDs and precise start timestamps across renders without causing expensive UI thrashing or unnecessary component re-renders.
- **Time Delta Arithmetic:** Calculates elapsed time dynamically using current system millisecond snapshots (`Date.now()`) minus historical benchmarks rather than relying on unreliable interval counters.
- **Strict Type Definitions:** Engineered with 100% type safety, utilizing union types, explicit function return signatures (`: string`, `: void`), and explicit hook generics.

---

## 🛠️ Tech Stack & Configurations

- **Frontend Library:** React 18+ (Functional Components)
- **Language:** TypeScript (Strict Mode)
- **Build Tool / Dev Server:** Vite
- **Strict Module Parsing:** Configured to respect `verbatimModuleSyntax` for safe tree-shaking and compilation compilation optimization.

---

## 📂 Core Component Architecture

### Implementation Snippet (`Stopwatch.tsx`)

The stopwatch calculations split absolute elapsed milliseconds down into precise human-readable hours, minutes, seconds, and centiseconds via custom string padding functions:

```typescript
function formatTime(): string {
    let hours: number | string = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes: number | string = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds: number | string = Math.floor((elapsedTime / 1000) % 60);
    let milliseconds: number | string = Math.floor((elapsedTime % 1000) / 10);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}
```

---

## 💻 Local Development Setup

To run this project locally, ensure you have Node.js installed on your system, then follow these steps:

    Clone or move into the workspace subfolder:
    ```Bash
    cd stopwatch-app
    ```

    Install project dependencies:
    ```Bash
    npm install
    ```

    Start the local development server:
    ```Bash
    npm run dev
    ```

    Open the application:
    The terminal will provide a local address (typically http://localhost:5173/). If automated opening is supported, append --open to your execution string.

---
