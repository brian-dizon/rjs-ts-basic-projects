# Job Experience Portfolio (Tabs Project)

Welcome! This documentation is designed to help you understand how this React application works, from the basic setup to the flow of data. If you are new to React or TypeScript, this guide is for you.

## 🚀 What is this App?

This is a "Tabs" application. It fetches a list of job experiences from an API and displays them one at a time.
- **Left Side / Top:** You see a list of companies (buttons).
- **Main Area:** You see the details for the selected company (Title, Dates, Job Duties).

It demonstrates how to handle **remote data**, **loading states**, **custom hooks**, and **scalable architecture** in React.

## 🛠 Getting Started

To run this project locally on your machine:

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Start the Development Server:**
    ```bash
    npm run dev
    ```
3.  **Open in Browser:**
    Usually at `http://localhost:5173` (check your terminal output).

## 📂 Project Structure

Here is a quick overview of the organized file structure in the `src` folder:

- **`main.tsx`**: The entry point. It mounts the React application to the DOM.
- **`App.tsx`**: The main layout component. It uses our custom hook to get data and coordinates the UI.
- **`types/index.ts`**: Contains the TypeScript definitions (contracts) for our data.
- **`hooks/useFetchJobs.ts`**: A custom hook that handles fetching data, loading states, and errors.
- **`components/BtnContainer.tsx`**: The component that displays the list of company buttons.
- **`components/JobInfo.tsx`**: The component that displays the details of the currently selected job.
- **`components/Duties.tsx`**: A smaller component specifically for listing the job responsibilities.

---

## 🧠 How It Works (Code Walkthrough)

### 1. The Data Shape (`src/types/index.ts`)
Before writing code, we defined what a "Job" looks like. This helps TypeScript catch errors.
```typescript
export type Job = {
  id: string;
  order: number;
  title: string;
  dates: string;
  duties: string[];
  company: string;
};
```

### 2. The Logic Layer (`src/hooks/useFetchJobs.ts`)
We extracted the complex logic into a **Custom Hook**. This keeps our components clean.
The `useFetchJobs` hook manages:
- `isLoading`: Are we currently fetching data?
- `isError`: Did something go wrong?
- `jobs`: The actual list of data.

It uses `useEffect` to fetch data from the API automatically when the app starts.

### 3. The "Coordinator" (`App.tsx`)
`App.tsx` is now much simpler. It calls the hook and decides what to show:
- If `isLoading` is true → Show Loading Spinner.
- If `isError` is true → Show Error Message.
- If data is ready → Render `BtnContainer` and `JobInfo`.

It also manages one piece of local UI state: `currentItem` (which tab is active).

### 4. Rendering Details (`components/JobInfo.tsx` & `components/Duties.tsx`)
Inside `JobInfo`, we grab the specific job using the index. We have safety checks to ensure the job exists before trying to render it.
The duties are passed to the `Duties` component, which now uses stable keys (indices) for better performance instead of random IDs.

---

## 🎓 Key Learning Points

By studying this code, you learn:
- **Custom Hooks:** How to separate *logic* (fetching data) from *UI* (displaying data).
- **Folder Structure:** How to organize a project into `components`, `hooks`, and `types` for scalability.
- **Conditional Rendering:** Handling Loading, Error, and Success states gracefully.
- **TypeScript:** Using interfaces to define data shapes and strictly typing props.
- **Performance:** Avoiding anti-patterns like generating random keys during render.

## 🔮 Future Improvements (Next Steps)

If you want to practice improving this app further, here are some challenges:

1.  **Unit Testing:** Add tests using Vitest and React Testing Library to ensure the components and hook work as expected.
2.  **Runtime Validation:** Use a library like **Zod** in `useFetchJobs` to verify that the API response actually matches the `Job` type structure.
3.  **Styling:** Migrate the CSS to a CSS-in-JS solution (like Styled Components) or a utility framework (like Tailwind CSS).

Happy Coding! 🚀
