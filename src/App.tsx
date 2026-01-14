import { useState, type ChangeEvent, type FormEvent, type JSX } from "react";
import data from "./data";

const App = (): JSX.Element => {
  const [count, setCount] = useState<number>(1);
  const [text, setText] = useState<string[]>([]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    let amount = count;
    setText(data.slice(0, amount));
  };

  const handleCountChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setCount(parseInt(e.target.value));
  };

  return (
    <section className="section-center">
      <h4>tired of boring lorem ipsum?</h4>
      <form className="lorem-form" onSubmit={handleSubmit}>
        <label htmlFor="amount">paragraphs:</label>
        <input type="number" name="amount" id="amount" min="1" step="1" max="8" value={count} onChange={handleCountChange} />
        <button className="btn" type="submit">
          generate
        </button>
      </form>
      <article className="lorem-text">
        {text.map((item, index) => {
          return <p key={index}>{item}</p>;
        })}
      </article>
    </section>
  );
};

export default App;
