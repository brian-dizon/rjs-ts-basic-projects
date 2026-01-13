import data, { type Celebrant } from "./data";

const ListButton = ({ people, setPeople }: { people: Celebrant[]; setPeople: React.Dispatch<React.SetStateAction<Celebrant[]>> }) => {
  return (
    <div>
      {people.length > 0 ? (
        <button type="button" className="btn btn-block" onClick={() => setPeople([])}>
          clear all
        </button>
      ) : (
        <button type="button" className="btn btn-block" onClick={() => setPeople(data)}>
          reset
        </button>
      )}
    </div>
  );
};

export default ListButton;
