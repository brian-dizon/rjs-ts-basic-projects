import SingleItem from "./SingleItem";
import { type ItemsProps } from "./types";

const Items = ({ items, removeItem, editItem }: ItemsProps) => {
  return (
    <div className="items">
      {items.map((item) => (
        <SingleItem key={item.id} item={item} removeItem={removeItem} editItem={editItem} />
      ))}
    </div>
  );
};

export default Items;
