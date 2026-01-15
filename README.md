# Grocer Buddy 🛒

**A React + TypeScript Grocery List Application**

Welcome to the **Grocer Buddy** codebase! This documentation is designed to help you understand not just *how* to run the project, but *how it works* under the hood. It bridges the gap between raw code and architectural understanding.

---

## 🚀 Quick Start

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Start Development Server:**
    ```bash
    npm run dev
    ```
3.  **Build for Production:**
    ```bash
    npm run build
    ```

---

## 🔄 System Flow

Here is how the application executes, from the moment the browser loads to a user action:

1.  **Entry Point (`main.tsx`):**
    *   The application boots up here. It finds the HTML element with `id="root"` and injects the React application into it.
    *   It wraps the entire app in `React.StrictMode` (a development tool that highlights potential problems).

2.  **State Initialization (`App.tsx`):**
    *   When the `<App />` component mounts, it initializes its state (`items`).
    *   It calls `getLocalStorage()` immediately to see if there is any saved data from a previous session.
    *   If data exists, it parses the JSON; otherwise, it starts with an empty array.

3.  **Rendering the UI:**
    *   **`Form` Component:** Renders the input field. It waits for user input.
    *   **`Items` Component:** Receives the list of items from `App`. It loops through them and renders a `SingleItem` for each.

4.  **User Interaction (The "Data Flow"):**
    *   **Adding:** User types in `Form` -> Hits Enter -> `addItem` function runs in `App` -> State updates -> UI Re-renders.
    *   **Focus:** After adding, `useRef` in `Form` forces the browser focus back to the input so the user can keep typing.
    *   **Storage:** Every time the state changes (Add/Edit/Delete), the `setLocalStorage` helper ensures the browser's local storage stays in sync.

---

## 🧠 Concepts to Know

If you are new to React or TypeScript, here are the specific patterns used in this project:

### 1. State Lifting (Lifting State Up)
You will notice the `items` state lives in `App.tsx`, even though it is displayed in `Items.tsx` and created in `Form.tsx`.
*   **Why?** Because multiple components need access to this data. By keeping it in the parent (`App`), we can pass the *data* down to `Items` and the *functions to modify it* down to `Form`.

### 2. Controlled Inputs
In `Form.tsx`, the input field's value is tied directly to React state (`newItemName`).
*   **Concept:** The HTML input doesn't keep its own internal state. React is the "single source of truth." When you type, `onChange` updates React state, which then updates the input's `value`.

### 3. `useRef` for DOM Access
In `Form.tsx`, we use `useRef`.
*   **Concept:** React usually abstracts the DOM away. However, to manage **Focus** (forcing the cursor into the box), we need to talk directly to the HTML element. `useRef` gives us a "handle" to the actual DOM node.

### 4. TypeScript Generics
You will see syntax like `useState<TaskItem[]>`.
*   **Concept:** This tells TypeScript: "This state isn't just *any* array, it is specifically an array of objects that match the `TaskItem` structure." This prevents us from accidentally pushing a string or number into our object list.

---

## 📚 Detailed Function Reference

### `src/App.tsx`

| Function | Type | Description |
| :--- | :--- | :--- |
| **`getLocalStorage`** | `() => TaskItem[]` | **Helper.** Reads from browser `localStorage`. Includes a `try-catch` block to handle corrupted JSON data safely (returning an empty array if parsing fails). |
| **`setLocalStorage`** | `(list: TaskItem[]) => void` | **Helper.** Takes the current list of tasks, converts it to a JSON string, and saves it to the browser. |
| **`addItem`** | `(itemName: string) => void` | **Action.** Creates a new task object (using `nanoid` for a unique ID), adds it to the state array, and triggers a Toast notification. |
| **`editItem`** | `(id: string) => void` | **Action.** Toggles the `isCompleted` boolean. It maps over the array, finds the matching ID, and creates a *new* object with the flipped value (immutability pattern). |
| **`removeItem`** | `(id: string) => void` | **Action.** Filters the array to remove the item with the matching ID. |

### `src/Form.tsx`

| Function | Type | Description |
| :--- | :--- | :--- |
| **`handleSubmit`** | `(e: FormEvent) => void` | Prevents default form submission (page reload), validates that input isn't empty, calls the parent's `addItem`, resets the text, and restores focus using `inputRef`. |

---

## 📂 Project Structure

```
/src
├── App.tsx          # Main Logic Controller (State & Handlers)
├── Form.tsx         # User Input Component
├── Items.tsx        # List Container Component
├── SingleItem.tsx   # Individual List Item (Checkbox & Delete)
├── types.ts         # Shared TypeScript Interfaces (TaskItem)
├── main.tsx         # Application Entry Point
└── index.css        # Global Styles
```

## 🛠 Tech Stack

*   **React:** UI Library.
*   **TypeScript:** Type safety.
*   **Vite:** Build tool (fast development server).
*   **React-Toastify:** For the pop-up notifications.
*   **Nanoid:** For generating unique IDs for list items.