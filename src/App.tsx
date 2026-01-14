// @ts-ignore
import Values from "values.js";
import { type ColorValue } from "./types";
import { useState, type ChangeEvent, type FormEvent } from "react";
import SingleColor from "./SingleColor";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [color, setColor] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [list, setList] = useState<ColorValue[]>(new Values("#f15025").all(10));

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const newColors = new Values(color).all(10);
      setList(newColors);
      setError(false);
    } catch (error) {
      setError(true);
      console.log(error);
    }
  };

  return (
    <>
      <section className="flex items-center gap-4 p-8 h-24">
        <h3 className="text-2xl font-bold">color generator</h3>
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input type="color" name="color" id="color" value={color} onChange={handleChange} className="h-10 w-14 cursor-pointer bg-transparent border-none" />

          <input className={`${error ? "border-red-500" : "border-gray-500"} border p-2 rounded w-48`} type="text" value={color} onChange={handleChange} placeholder="#f15025" />

          <button className="bg-blue-600 text-white p-2 rounded  px-4" type="submit">
            Submit
          </button>
        </form>
      </section>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(223.33px,1fr))] grid-rows-[repeat(auto-fit,minmax(96px,1fr))] min-h-[calc(100vh-100px)]">
        {list.map((color, index) => {
          return <SingleColor key={index} {...color} index={index} hexColor={color.hex} />;
        })}
      </section>

      <ToastContainer />
    </>
  );
};

export default App;
