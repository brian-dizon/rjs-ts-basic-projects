import type { Celebrant } from "./data";

const ListItemPerson = ({ id, name, age, image }: Celebrant) => {
  return (
    <article key={id} className="person">
      <img src={image} alt={name} />
      <div>
        <h4>{name}</h4>
        <p>{age} years</p>
      </div>
    </article>
  );
};

export default ListItemPerson;
