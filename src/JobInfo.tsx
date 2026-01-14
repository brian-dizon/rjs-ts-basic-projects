import Duties from "./Duties";
import { type JobInfoProps } from "./types";

const JobInfo = ({ jobs, currentItem }: JobInfoProps) => {
  if (jobs.length === 0) {
    return <></>;
  }
  const { company, dates, duties, title } = jobs[currentItem];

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
