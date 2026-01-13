import Tour from "./Tour";
import { type ToursProps } from "./types";

const Tours = ({ tours, handleDelete }: ToursProps) => {
  return (
    <section>
      <div className="tours">
        {tours.map((tour) => {
          return <Tour key={tour.id} tour={tour} handleDelete={handleDelete} />;
        })}
      </div>
    </section>
  );
};
export default Tours;
