import { useState, useMemo } from "react";
import Title from "./Title";
import menu from "./data";
import Menu from "./Menu";
import { type MenuItem } from "./types";
import Categories from "./Categories";

const ALL_CATEGORY = "all";

const App = () => {
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);

  const categories = useMemo<string[]>(() => {
    return [ALL_CATEGORY, ...new Set(menu.map((item) => item.category))];
  }, []);

  const menuItems = useMemo<MenuItem[]>(() => {
    if (activeCategory === ALL_CATEGORY) {
      return menu;
    }
    return menu.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <main>
      <section className="menu">
        <Title text="Our Menu" />
        <Categories categories={categories} filterItems={setActiveCategory} />
        <Menu menuItems={menuItems} />
      </section>
    </main>
  );
};

export default App;
