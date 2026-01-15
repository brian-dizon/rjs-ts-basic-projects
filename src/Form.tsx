import { useState, type ChangeEvent, type FormEvent, type JSX, useRef } from "react";

interface FormProps {
  addItem: (itemName: string) => void;
}
const Form = ({ addItem }: FormProps): JSX.Element => {
  const [newItemName, setNewItemName] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newItemName) return;
    addItem(newItemName.trim());
    setNewItemName("");
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h4>grocer buddy</h4>
      <div className="form-control">
        <input
          type="text"
          className="form-input"
          value={newItemName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setNewItemName(e.target.value)}
          ref={inputRef}
        />
        <button type="submit" className="btn">
          add item
        </button>
      </div>
    </form>
  );
};

export default Form;
