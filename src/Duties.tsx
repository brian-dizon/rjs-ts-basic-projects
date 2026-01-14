import { FaAngleDoubleRight } from "react-icons/fa";
import { type DutiesProps } from "./types";

const Duties = ({ duties }: DutiesProps) => {
  return (
    <div>
      {duties.map((duty) => {
        const randomId = crypto.randomUUID();
        return (
          <div className="job-desc" key={randomId} id={randomId}>
            <FaAngleDoubleRight className="job-icon" />
            <p>{duty}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Duties;
