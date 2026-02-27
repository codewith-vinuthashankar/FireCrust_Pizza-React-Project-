import React, { useState } from "react";

function MenuItem({
  image,
  name,
  price,
  ingredients,
  quantity,
  onAdd,
  onRemove,
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="menuItem">
      
      <div
        className={`flipCard ${isFlipped ? "flipped" : ""}`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className="flipCardInner">
         
          <div
            className="flipCardFront"
            style={{ backgroundImage: `url(${image})` }}
          ></div>

          {/* BACK SIDE */}
          <div className="flipCardBack">
            <h4>Ingredients</h4>
            <ul>
              {ingredients &&
                ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
            </ul>
          </div>
        </div>
      </div>

       <h3 className="menuItemName">{name}</h3>

    
      <p className="menuItemPrice">₹{price}</p>

     
      <div className="cartBtnWrapper">
        {quantity === 0 ? (
          <button onClick={onAdd}>Add to Cart</button>
        ) : (
          <div className="quantityControls">
            <button onClick={onRemove}>−</button>
            <span>{quantity}</span>
            <button onClick={onAdd}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MenuItem;


