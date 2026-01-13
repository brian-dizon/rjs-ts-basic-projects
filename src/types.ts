export type Tour = {
  id: string;
  name: string;
  info: string;
  image: string;
  price: string;
};

export interface ToursProps {
  tours: Tour[];
  handleDelete: (id: string) => void;
}

export interface TourProps {
  tour: Tour;
  handleDelete: (id: string) => void;
}
