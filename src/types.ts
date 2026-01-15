export type TaskItem = {
  id: string | number;
  name: string;
  isCompleted: boolean;
};

export interface ItemsProps {
  items: TaskItem[];
  removeItem: (id: string | number) => void;
  editItem: (id: string | number) => void;
}

export interface SingleItemProps {
  item: TaskItem;
  removeItem: (id: string | number) => void;
  editItem: (id: string | number) => void;
}
