import { useState } from "react";
import questionsRaw, { type Question } from "./data";
import Questions from "./Questions";

const App = () => {
  const [questions, setQuestions] = useState<Question[]>(questionsRaw);

  return <Questions questions={questions} />;
};
export default App;
