import { useState, type JSX } from "react";
import Form from "./Form";
import { type TaskItem } from "./types";
import { ToastContainer, toast } from "react-toastify";

import { nanoid } from "nanoid";
import Items from "./Items";

const getLocalStorage = (): TaskItem[] => {
  let list = localStorage.getItem("list");
  if (list) {
    try {
      list = JSON.parse(list);
    } catch (error) {
      list = null;
    }
    return (list as unknown as TaskItem[]) || [];
  } else {
    return [];
  }
};

const setLocalStorage = (list: TaskItem[]): void => {
  localStorage.setItem("list", JSON.stringify(list));
};

const App = (): JSX.Element => {
  const [items, setItems] = useState<TaskItem[]>(getLocalStorage());

  const addItem = (itemName: string): void => {
    const newItem: TaskItem = {
      id: nanoid(),
      name: itemName,
      isCompleted: false,
    };

    const newItems = [...items, newItem];
    setItems(newItems);
    setLocalStorage(newItems);
    toast.success(`Task: ${newItem.name} added successfully!`);
  };

  const removeItem = (id: string | number): void => {
    const newItems = items.filter((item) => item.id !== id);
    setItems(newItems);
    setLocalStorage(newItems);
  };

  const editItem = (id: string | number): void => {
    const newItems = items.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    });
    setItems(newItems);
    setLocalStorage(newItems);
  };

  return (
    <section className="section-center">
      <ToastContainer />
      <Form addItem={addItem} />
      <Items items={items} removeItem={removeItem} editItem={editItem} />
    </section>
  );
};

export default App;
