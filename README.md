# React + TypeScript: Basic Projects Series 🚀

Welcome to the central repository for a collection of React and TypeScript mini-projects. This repository is structured as a learning journey, with each branch representing a distinct project that focuses on specific React concepts, hooks, and patterns.

---

## 📂 Project Roadmap & Branches

This repository uses branches to separate different mini-applications. Each branch is a self-contained project:

- **`01-birthday-app`**: Focuses on state management and rendering lists.
- **`02-tours`**: Handles API fetching, loading states, and conditional rendering.
- **`03-reviews`**: Focuses on state logic for "previous/next" navigation and random data selection.
- **`04-accordion-faqs`**: Implementing toggle logic and interactive UI components.
- **`05-menu`**: Filtering data and dynamically rendering categories.
- **`06-tabs`**: Complex state handling for tabbed navigation and asynchronous data.
- **`07-slider` / `07-react-slick`**: Implementing carousels using both manual logic and external libraries.
- **`08-lorem-generator`**: Forms, input handling, and string manipulation.
- **`09-color-generator`**: Integrating external libraries (like `values.js`) and clipboard API interaction.
- **`10-grocery-bud` (Current)**: Focuses on **Local Storage persistence**, CRUD operations, and focus management.
- **`master`**: The main entry point containing the latest stable work or project configuration.

---

## 🛒 Current Project: Grocery Bud (`10-grocery-bud`)

This application is a feature-rich task manager that helps users track grocery items with persistent storage.

### 🔄 System Flow

1.  **Initialization (`main.tsx` & `App.tsx`):**
    *   The app boots and immediately checks the browser's **Local Storage**.
    *   If previous items exist, they are loaded into the `items` state.
2.  **Adding Items (`Form.tsx`):**
    *   The user types a name and submits.
    *   `addItem` generates a unique ID (via `nanoid`), updates the state, and saves to Local Storage.
    *   **Focus Logic:** The input field automatically regains focus after submission for a seamless user experience.
3.  **Managing Items (`SingleItem.tsx`):**
    *   **Edit:** Clicking a checkbox toggles the `isCompleted` status.
    *   **Delete:** Clicking "delete" removes the item from the list and storage.
4.  **Feedback:**
    *   Success/error notifications are displayed using **React-Toastify**.

---

### 🧠 Beginner's Guide to the Code

#### **1. `useRef` (React Hook)**
- **What it is:** A way to grab a direct "handle" on a DOM element.
- **Where it is used:** In `Form.tsx` to reference the `<input />`.
- **Why it is used here:** To call `.focus()` programmatically after the user adds an item, so they don't have to click the input again.
- **Other Use Cases:** Controlling video playback or integrating with 3rd-party animation libraries.

#### **2. `localStorage` (Web API)**
- **What it is:** A browser feature that stores data even after the page is refreshed.
- **Where it is used:** In `App.tsx` within `getLocalStorage` and `setLocalStorage`.
- **Why it is used here:** To ensure the user's grocery list isn't lost when they close the tab or refresh the page.
- **Other Use Cases:** Remembering user theme preferences (dark/light mode) or shopping cart contents.

#### **3. Optional Chaining (`?.`)**
- **What it is:** A JavaScript feature that allows you to read a property deep inside an object without crashing if a part of the path is `null` or `undefined`.
- **Where it is used:** `inputRef.current?.focus()`.
- **Why it is used here:** Because `inputRef.current` might be `null` before the component finishes loading; the `?.` ensures the code only runs if the element exists.

---

## 🛠 Suggestions for Improvement

1.  **Empty State UI:** Currently, if the list is empty, the screen is just blank. Adding a "No items found" illustration or message would improve UX.
2.  **Edit Name:** Users can currently toggle "completed," but they can't change the name of an item once added. Adding an "Edit" button to rename items would be a great next step.
3.  **A11y (Accessibility):** Ensure all buttons have descriptive `aria-label` attributes for screen readers, especially the delete button which currently only has text.

---

## 🚀 How to Run

1. `git checkout 10-grocery-bud`
2. `npm install`
3. `npm run dev`