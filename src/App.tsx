import { useEffect, useState } from "react";
import Loading from "./Loading";
import Tours from "./Tours";
import { type Tour } from "./types";

const url = "https://www.course-api.com/react-tours-project";

const App = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const handleDelete = (id: string): void => {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  };

  const fetchTours = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch tours");
      }
      const data: Tour[] = await response.json();
      setTours(data);
    } catch (error) {
      console.log(error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchTours();
  }, []);

  if (isLoading) {
    return (
      <main>
        <Loading />
      </main>
    );
  }

  return (
    <main>
      <div className="title">
        <h2>our tours</h2>
        <div className="title-underline"></div>
      </div>
      {tours.length > 0 ? (
        <Tours tours={tours} handleDelete={handleDelete} />
      ) : (
        <button className="btn" onClick={() => fetchTours()} style={{ marginTop: "2rem" }}>
          Reset
        </button>
      )}
    </main>
  );
};
export default App;
