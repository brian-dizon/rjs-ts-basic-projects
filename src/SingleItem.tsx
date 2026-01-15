import { type SingleItemProps } from "./types";

const SingleItem = ({ item, removeItem, editItem }: SingleItemProps) => {
  const { id, name, isCompleted } = item;

  return (
    <div className="single-item">
      <input type="checkbox" checked={isCompleted} onChange={() => editItem(id)} />
      <p
        style={{
          textTransform: "capitalize",
          textDecoration: isCompleted ? "line-through" : "none",
        }}
      >
        {name}
      </p>
      <button type="button" className="btn remove-btn" onClick={() => removeItem(id)}>
        delete
      </button>
    </div>
  );
};

export default SingleItem;
