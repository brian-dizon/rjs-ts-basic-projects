export type MenuItem = {
  id: number;
  title: string;
  price: number;
  img: string;
  category: string;
  desc: string;
};

export interface MenuItemProps {
  menuItems: MenuItem[];
}

export interface CategoriesProps {
  categories: string[];
  filterItems: (category: string) => void;
}
