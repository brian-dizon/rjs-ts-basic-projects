import { type Question } from "./data";
import QuestionSingle from "./QuestionSingle";

const Questions = ({ questions }: { questions: Question[] }) => {
  return <section>{questions && questions.map((question) => <QuestionSingle question={question} key={question.id} />)}</section>;
};

export default Questions;
