import { useState } from "react";
import data, { type Celebrant } from "./data";
import List from "./List";
import ListButton from "./ListButton";

const App = () => {
  const [people, setPeople] = useState<Celebrant[]>(data);
  return (
    <main>
      <section className="container">
        <h3>{people.length} birthdays today</h3>
        <List people={people} />
        <ListButton people={people} setPeople={setPeople} />
      </section>
    </main>
  );
};

export default App;
