import { useEffect, useState } from "react";
import JobInfo from "./JobInfo";
import { type Job } from "./types";
import BtnContainer from "./BtnContainer";

const url: string = "https://www.course-api.com/react-tabs-project";

const App = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [currentItem, setCurrentItem] = useState<number>(0);

  const fetchJobs = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Something went wrong");
      }
      const data: Job[] = await response.json();
      setJobs(data);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (isLoading) {
    return (
      <section className="jobs-center">
        <div className="loading"></div>
      </section>
    );
  }

  return (
    <section className="jobs-center">
      <BtnContainer jobs={jobs} currentItem={currentItem} setCurrentItem={setCurrentItem} />
      <JobInfo jobs={jobs} currentItem={currentItem} />
    </section>
  );
};

export default App;
