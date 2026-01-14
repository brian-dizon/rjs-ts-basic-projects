# React TypeScript Carousel Project

Welcome to the **React TypeScript Carousel** project! This repository contains a production-ready, highly typed image slider component built with React, TypeScript, and Vite.

This documentation is designed to help developers of all levels understand not just *how* to run the project, but *how it works* under the hood.

---

## 🚀 Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)

### Installation
1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd rjs-ts-basic-projects
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the App
-   **Development Mode:**
    ```bash
    npm run dev
    ```
    Open your browser to the URL shown (usually `http://localhost:5173`).

-   **Linting:**
    ```bash
    npm run lint
    ```
    Checks code quality and TypeScript rules.

---

## 🔄 System Flow

This section describes the "lifecycle" of the application from the moment it loads to how it updates the UI.

1.  **Entry Point (`src/main.tsx`)**:
    -   The application starts here.
    -   It searches for an HTML element with `id="root"` in `index.html`.
    -   **Safety Check**: It performs a runtime check to ensure the root element exists. If missing, it throws an explicit error rather than crashing silently.
    -   It mounts the `<App />` component inside `React.StrictMode`.

2.  **Main Layout (`src/App.tsx`)**:
    -   This is the top-level container.
    -   It simply renders the `<Carousel />` component inside a `<main>` HTML tag.

3.  **Component Initialization (`src/Carousel.tsx`)**:
    -   **State Setup**: The `Carousel` initializes two pieces of state:
        -   `people`: The list of slide data (loaded from `data.ts`).
        -   `currentPerson`: A number representing the index of the currently visible slide (starts at 0).
    -   **Effect Hook**: A `useEffect` hook runs to set up an interval timer. Every 5 seconds, it calls `nextSlide`.

4.  **Rendering Loop**:
    -   The component maps over the `people` array.
    -   It calculates the CSS `transform` property for *every* slide based on its position relative to `currentPerson`.
    -   **Result**: The active slide gets `opacity: 1` and `translateX(0)`. Others are moved off-screen (`translateX(100%)` or `translateX(-100%)`) and hidden.

---

## 📚 Detailed Function Reference

Below is a breakdown of the core functions used in the `Carousel` component.

| Function / Symbol | Type / Signature | Description |
| :--- | :--- | :--- |
| **`Carousel`** | `() => JSX.Element` | The main functional component. It manages the slider state, auto-play logic, and rendering of individual slides. |
| **`prevSlide`** | `() => void` | **Action**: Moves the slider backward.<br>**Logic**: Uses `(oldPerson - 1 + length) % length` to handle the "infinite loop" when going back from the first slide (index 0) to the last. |
| **`nextSlide`** | `() => void` | **Action**: Moves the slider forward.<br>**Logic**: Uses `(oldPerson + 1) % length` to wrap around to 0 when the last slide is reached. |
| **`useEffect`** | React Hook | **Purpose**: Handles the auto-play functionality.<br>**Behavior**: Sets up a `setInterval` that triggers `nextSlide` every 5000ms. <br>**Cleanup**: Returns a function to `clearInterval` preventing memory leaks when the component unmounts or updates. |
| **`useCallback`** | React Hook | **Purpose**: Memorizes the `prevSlide` and `nextSlide` functions.<br>**Why?**: Ensures these functions maintain stable references between renders, which allows them to be safely added to the `useEffect` dependency array without causing infinite loops. |

---

## 🧠 Concepts to Know

If you are new to React or TypeScript, here are the key concepts used in this codebase:

### 1. Modulo Arithmetic (`%`) for Infinite Looping
You will see logic like `(oldPerson + 1) % people.length`.
-   **Concept**: The modulo operator returns the remainder of a division.
-   **Why we use it**: It's perfect for cycling through arrays.
    -   If `length` is 4 and `current` is 3 (the last item): `(3 + 1) % 4` equals `0`. This automatically wraps the slider back to the start!

### 2. TypeScript Interfaces
In `src/data.ts`, we define:
```typescript
export type Person = {
  id: number;
  image: string;
  name: string;
  title: string;
  quote: string;
};
```
-   **Concept**: This acts as a "contract". It tells TypeScript exactly what shape a `Person` object must have.
-   **Benefit**: If you try to access `person.age` (which doesn't exist) or pass a number where a string is expected, TypeScript will yell at you *before* you run the code.

### 3. Referential Equality (`useCallback`)
We wrapped our slide functions in `useCallback`:
```typescript
const nextSlide = useCallback(() => { ... }, [people.length]);
```
-   **Problem**: In JavaScript, defining a function `const foo = () => {}` inside a component creates a *new* function every time the component re-renders.
-   **Solution**: `useCallback` tells React: "Keep this exact function in memory and don't recreate it unless `people.length` changes." This stabilizes the dependency for `useEffect`.

### 4. Safe DOM Access
In `main.tsx`:
```typescript
if (!root) throw new Error('Root element not found');
```
-   **Concept**: TypeScript knows that `document.getElementById` *might* return `null`.
-   **Best Practice**: Instead of using the risky `!` (non-null assertion), we explicitly check if it exists. This makes the application crash gracefully with a helpful error message if something is wrong with the HTML, rather than a cryptic `cannot read property of null`.

---

## 🛠 Project Structure

```text
src/
├── assets/          # Static assets (images, SVGs)
├── App.tsx          # Root component
├── Carousel.tsx     # Main slider logic and UI
├── data.ts          # Mock data and TypeScript types
├── index.css        # Global styles
└── main.tsx         # Application entry point
```

## 📦 Scripts

-   `npm run dev`: Start development server (Vite).
-   `npm run build`: Compile TypeScript and build for production.
-   `npm run lint`: Run ESLint to check for code style issues.
-   `npm run preview`: Preview the production build locally.