import { useState } from "react";
import { type Question } from "./data";
import { FaMinus, FaPlus } from "react-icons/fa";

interface QuestionSingleProps {
  question: Question;
}

const QuestionSingle = ({ question }: QuestionSingleProps) => {
  const [showInfo, setShowInfo] = useState(false);
  const { title, info } = question;

  return (
    <article className="question">
      <header>
        <h5>{title}</h5>
        <button className="question-btn" onClick={() => setShowInfo(!showInfo)}>
          {showInfo ? <FaMinus /> : <FaPlus />}
        </button>
      </header>
      {showInfo && <p>{info}</p>}
    </article>
  );
};

export default QuestionSingle;
