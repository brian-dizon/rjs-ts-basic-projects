import { type JSX } from "react";
import { type SingleColorProps } from "./types";
import { toast } from "react-toastify";

const SingleColor = ({ rgb, weight, index, hexColor }: SingleColorProps): JSX.Element => {
  const bcg = rgb.join(",");

  const handleClick = async () => {
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText("#" + hexColor);
        toast.success("Copied to clipboard");
      } catch (error) {
        toast.error("Something went wrong");
      }
    } else {
      toast.error("Clipboard access not available.");
    }
  };

  return (
    <article onClick={handleClick} className={`p-4 cursor-pointer ${index > 10 ? "text-white" : "text-black"}`} style={{ backgroundColor: `rgb(${bcg})` }}>
      <p className="percent-value">{weight}%</p>
      <p className="color-value">#{hexColor}</p>
    </article>
  );
};

export default SingleColor;
