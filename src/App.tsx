import { useState } from "react";
import JobInfo from "./components/JobInfo";
import BtnContainer from "./components/BtnContainer";
import { useFetchJobs } from "./hooks/useFetchJobs";

const App = () => {
  const { isLoading, isError, jobs } = useFetchJobs();
  const [currentItem, setCurrentItem] = useState<number>(0);

  if (isLoading) {
    return (
      <section className="jobs-center">
        <div className="loading"></div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="jobs-center">
        <div className="error">
          <h2>There was an error loading data...</h2>
        </div>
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