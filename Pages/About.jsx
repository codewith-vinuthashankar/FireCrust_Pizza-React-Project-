import React from "react";
import MyPhoto from "../assests_myproject/myabout.jpg";
import "../Style/About.css";

function About() {
  return (
    
    <div className="about">
  <h1>ABOUT US</h1>

  <div className="img">
    <img src={MyPhoto} alt="FireCrust Pizza" />

    <p>
      Welcome to FireCrust Pizza, a home-based pizza kitchen built on passion,
      quality, and flavor. What started as a love for making delicious pizzas at
      home has grown into a commitment to serve freshly baked pizzas that bring
      authentic taste and comfort to every customer.

      <br /><br />

      At FireCrust Pizza, every pizza is handcrafted with care using fresh dough,
      rich sauces, and carefully selected toppings. Our pizzas are prepared in a
      clean, hygienic home kitchen and baked to perfection.

      <br /><br />

      Whether it’s a casual meal, a family gathering, or a special craving,
      FireCrust Pizza is here to serve oven-fresh happiness straight from our
      home to yours.

      <br /><br />
          <strong>
  Thank you for choosing FireCrust Pizza — your support and trust mean the
  world to us.
</strong>
    </p>



  </div>
</div>

  );
}

export default About;