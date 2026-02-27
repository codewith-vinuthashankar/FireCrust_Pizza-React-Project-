import React from "react";
import "../Style/Cart.css";

function Cart({ cartList, incrementQty, decrementQty }) {
  const totalPrice = cartList.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h1>Your Cart</h1>

      {cartList.length === 0 ? (
        <p>Your cart is empty 🍕</p>
      ) : (
        <>
          {cartList.map((item) => (
            <div className="cartItem" key={item.id}>
              <div className="cartLeft">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="cartRight">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="qtyControl">
                  <button onClick={() => decrementQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => incrementQty(item.id)}>+</button>
                </div>
              </div>
            </div>
          ))}

          <div className="cartTotal">
            <h2>Total Amount</h2>
            <p>₹ {totalPrice}</p>
            <button className="checkoutBtn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
