import Duties from "./Duties";
import { type JobInfoProps } from "../types";

const JobInfo = ({ jobs, currentItem }: JobInfoProps) => {
  const job = jobs[currentItem];

  if (!job) {
    return <></>;
  }

  const { company, dates, duties, title } = job;

  return (
    <article className="job-info">
      <h3>{title}</h3>
      <span className="job-company">{company}</span>
      <p className="job-date">{dates}</p>
      <Duties duties={duties} />
    </article>
  );
};

export default JobInfo;