import { useState, useEffect } from "react";
import { type Job } from "../types";

const url: string = "https://www.course-api.com/react-tabs-project";

export const useFetchJobs = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isError, setIsError] = useState<boolean>(false);

  const fetchJobs = async (): Promise<void> => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Something went wrong");
      }
      const data: Job[] = await response.json();
      setJobs(data);
    } catch (error) {
      setIsError(true);
      if (error instanceof Error) {
        console.error(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return { isLoading, isError, jobs };
};
