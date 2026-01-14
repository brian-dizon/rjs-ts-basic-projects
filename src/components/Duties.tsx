import { FaAngleDoubleRight } from "react-icons/fa";
import { type DutiesProps } from "../types";

const Duties = ({ duties }: DutiesProps) => {
  return (
    <div>
      {duties.map((duty, index) => {
        // Using index as key since the list is static for this view
        return (
          <div className="job-desc" key={index}>
            <FaAngleDoubleRight className="job-icon" />
            <p>{duty}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Duties;