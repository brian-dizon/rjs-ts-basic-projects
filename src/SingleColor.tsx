import { type JSX } from "react";
import { type SingleColorProps } from "./types";
import { toast } from "react-toastify";

const SingleColor = ({ rgb, weight, index, hexColor }: SingleColorProps): JSX.Element => {
  const bcg = rgb.join(",");

  const handleClick = () => {
    toast.success("Copied to clipboard");
    navigator.clipboard.writeText("#" + hexColor);
  };

  return (
    <article onClick={handleClick} className={`p-4 cursor-pointer ${index > 10 ? "text-white" : "text-black"}`} style={{ backgroundColor: `rgb(${bcg})` }}>
      <p className="percent-value">{weight}%</p>
      <p className="color-value">#{hexColor}</p>
    </article>
  );
};

export default SingleColor;
