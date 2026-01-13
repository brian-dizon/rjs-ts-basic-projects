import { useState } from "react";
import { type TourProps } from "./types";

const Tour = ({ tour, handleDelete }: TourProps) => {
  const [readMore, setReadMore] = useState(false);

  return (
    <article className="single-tour">
      <img src={tour.image} alt={tour.name} className="img" />
      <span className="tour-price">${tour.price}</span>
      <div className="tour-info">
        <h5>{tour.name}</h5>
        <p>
          {readMore ? tour.info : `${tour.info.substring(0, 200)}...`}
          <button type="button" className="info-btn" onClick={() => setReadMore(!readMore)}>
            {readMore ? "show less" : "read more"}
          </button>
        </p>
        <button className="delete-btn btn-block btn" onClick={() => handleDelete(tour.id)}>
          not interested
        </button>
      </div>
    </article>
  );
};

export default Tour;
