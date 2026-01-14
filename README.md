# React + TypeScript Menu Project

Welcome to the Menu Project! This documentation is designed to help you understand how this application is built using React, TypeScript, and modern JavaScript patterns. It is written specifically for developers who are new to these technologies.

## 1. Project Overview

This application displays a restaurant menu. It allows users to view all items or filter them by specific categories (like Breakfast, Lunch, or Shakes).

The application is built using **Components**. Think of components as Lego blocks; we build small, isolated pieces of UI (User Interface) and combine them to make the full application.

## 2. Advanced Logic & Optimization (`App.tsx`)

The `App.tsx` file is the "brain" of this specific feature. Beyond managing state, it uses advanced optimization techniques to ensure the app remains fast and efficient.

### Performance Optimization with `useMemo`

In React, every time a component's state changes, the entire function re-runs. If we have complex calculations (like filtering a large menu), we don't want to repeat that work unnecessarily. We use the **`useMemo` hook** to solve this.

#### How it works:

`useMemo` caches (remembers) the result of a calculation. It only re-calculates the value if one of its **dependencies** (the variables listed in the brackets `[]`) changes.

#### Why it is the best choice:

1. **Efficiency**: It prevents heavy logic (like `.map()` or `.filter()`) from running on every single render.

2. **Referential Stability**: In JavaScript, `[] === []` is **false**. `useMemo` ensures that if the data hasn't changed, the **memory reference** remains the same. This prevents child components like `Categories` or `Menu` from re-rendering accidentally, which is critical for **SEO performance** and maintaining high **Core Web Vitals** (like Cumulative Layout Shift).

#### Use Cases in this Project:

1. **Extracting Unique Categories**: We use `useMemo` to generate the category list once when the app loads. Since the raw menu data is static, we don't need to re-scan it every time a user clicks a button.

```typescript
const categories = useMemo<string[]>(() => {
  // Logic runs once due to the empty dependency array []
  return ["all", ...new Set(menu.map((item) => item.category))];
}, []);
```

2. **Filtering the Menu**: We only want to filter the menu when the `activeCategory` changes. If the component re-renders for some other reason, `useMemo` skips the filtering process and returns the cached list.

```typescript
const menuItems = useMemo<MenuItem[]>(() => {
  if (activeCategory === "all") return menu;
  return menu.filter((item) => item.category === activeCategory);
}, [activeCategory]); // Only re-runs when the user selects a new category
```

### Unique Data Handling with JS `Set()`

To build the category buttons, we first need a list of every category mentioned in our data. However, our data has duplicates (multiple "breakfast" items). We use the **`Set` object** to handle this efficiently.

- **What it is**: A `Set` is a built-in JavaScript collection that **only allows unique values**.

- **The Process**:

  1. `menu.map(...)` creates an array of categories (e.g., `['lunch', 'breakfast', 'lunch']`).

  2. `new Set(...)` instantly strips away the duplicates (e.g., `{'lunch', 'breakfast'}`).

  3. The `...` (**spread operator**) converts that Set back into a standard Array so we can add "all" to the front.

## 3. The Components

### `Categories.tsx` (The Filter Buttons)

- **Props**: Receives the memoized `categories` array.

- **Action**: Updates the `activeCategory` state in `App`.

### `Menu.tsx` (The List of Food)

- **Props**: Receives the memoized `menuItems`.

- **Rendering**: Uses `.map()` to render individual menu items.

## 4. TypeScript Features

- **Interfaces**: We define strict shapes for our data using `type` or `interface`.

```typescript
export type MenuItem = {
  id: number;
  title: string;
  category: string;
  price: number;
  img: string;
  desc: string;
};
```

- **Type Safety**: TypeScript ensures that we don't pass the wrong data into our optimized hooks or components, catching errors during development rather than at runtime.

## 5. Data Flow Summary

1. **App** loads raw data.

2. **App** uses `useMemo` and `Set()` to extract unique categories once.

3. **App** uses `useMemo` to filter items whenever the `activeCategory` state changes.

4. **App** passes optimized data to child components.

5. User interaction triggers a state update -> `useMemo` determines if a recalculation is needed -> UI updates efficiently.
