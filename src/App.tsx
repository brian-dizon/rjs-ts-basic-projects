import { useState } from "react";
import questionsRaw, { type Question } from "./data";
import Questions from "./Questions";

const App = () => {
  const [questions, setQuestions] = useState<Question[]>(questionsRaw);

  return (
    <section style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem", padding: "2rem" }}>
      <h3>Frequently Asked Questions</h3>
      <Questions questions={questions} />
    </section>
  );
};
export default App;
