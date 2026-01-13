import { type Celebrant } from "./data";
import ListItemPerson from "./ListItemPerson";

const List = ({ people }: { people: Celebrant[] }) => {
  return (
    <section>
      {people.map((person) => {
        return <ListItemPerson key={person.id} {...person} />;
      })}
    </section>
  );
};

export default List;
