import { type MenuItemProps } from "./types";
import MenuSingle from "./MenuSingle";

const Menu = ({ menuItems }: MenuItemProps) => {
  return (
    <div className="section-center">
      {menuItems.map((item) => (
        <MenuSingle key={item.id} {...item} />
      ))}
    </div>
  );
};

export default Menu;
