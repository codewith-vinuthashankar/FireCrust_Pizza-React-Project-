import React from "react";
import { MenuList } from "../helpers/MenuList";
import MenuItem from "../components/MenuItems";
import "../Style/Menu.css";

function Menu({ cartList, addToCart, removeFromCart }) {
  return (
    <div className="menu">
      <h1 className="menuTitle">Our Menu</h1>

      <div className="menuList">
        {MenuList.map((menuItem, key) => {
          const cartItem = cartList.find(
            (item) => item.name === menuItem.name
          );

          return (
            <MenuItem
        key={key}
        image={menuItem.image}
        name={menuItem.name}
         price={menuItem.price}
        ingredients={menuItem.ingredients}
        quantity={cartItem ? cartItem.quantity : 0}
        onAdd={() => addToCart(menuItem)}
          onRemove={() => removeFromCart(menuItem)}
/>

          );
        })}
        
      </div>
    </div>



  );
}

export default Menu;
