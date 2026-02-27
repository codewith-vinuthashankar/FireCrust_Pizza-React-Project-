// import React from 'react'
// import './App.css'

// import Basic from './component/Basic'
// import ImageGallery from './component/imageGallery/imageGallery'
// import StudentApp from './component/StudentApp/StudentApp'
// import Card from './component/Card/Card'
// import AnimalTable from './AnimalTable/AnimalTable'
// import Parent from './component/Props/Parent'
// import EmpApp from './component/EmpApp/empApp'
// import EventHandling from './component/EmpApp/EventHandling'
// import ProductApplication from './component/ProductsApplication/ProductApplication'
// import ComponentA from './component/PropsDrilling/ComponentA'
// import StudentDetails from './component/StudentDetails/StudentDetails'


// import CounterApp from './component/Hooks/UserState/CounterApp/CounterApp'

// import ChangeContent from './component/Hooks/UserState/ChangeContent/ChangeContent'
// import ToggleButton from './component/Hooks/UserState/ToogleButton/ToogleBotton'
// import ToggleText from './component/Hooks/UserState/ToggleText/ToggleText'
// import DayNight from './component/Hooks/UserState/DayNight/DayNight'
// import Aadhar from './component/Hooks/UserState/Aadhar/Aadhar'

// import TCard from './component/Hooks/UserState/ToggleCard/TCard'
// import Toggling from './component/Hooks/UserState/ToggleCard/Toggling'
// import DisplayQuestion from './component/Hooks/UserState/ToogleQuestion/DisplayQuestion'

// import DisplayAllQuestion from './component/Hooks/UserState/AsignToggleFifty/DisplayAllQuestion'
// import UseRef from './component/Hooks/UseRef/UseRef'
// import UseEffectCounter from './component/Hooks/UseEffect/UseEffectCounter'
// import Acomp from './component/Hooks/UseContext/Acomp'
// import ConditionalRendering from './component/ConditionalRendering/ConditionalRendering'
// import FormsEx1 from './component/ReactForms/Controlled/FormsEx1'
// import ReactControlledforms from './component/ReactForms/Controlled/ReactControlledforms'
// import UncontrolleForms from './component/ReactForms/UncontrolledForms/UncontrolleForms'
// import ProjectApp from './Projects/ProjectApp'
// import StudentCRUD from './component/componentss/StudentsCRUD'



// const App=()=>{
//   return(
//    <React.Fragment>


//      {/* <h1>Welcome to react js</h1>
//      <h3>I love js</h3> */}
       

//      {/* <Basic/> */}
   

//      {/* <ImageGallery/> */}

//      {/* <StudentApp/> */}

//       {/* <Card/>  */}

//       {/* <AnimalTable/> */}


//       {/* <Parent/> */}

//      {/* <EmpApp/> */}
//      {/* <EventHandling/> */}

//       {/* <ParentProductApplication/>  */}
//      {/* <ComponentA/> */}

//     {/* <StudentDetails/> */}

//          {/* <CounterApp/>  */}
//        {/* <ChangeContent/> */}
//       {/* <ToggleText/> */}
//       {/* <ToggleButton/> */}
//         {/* <DayNight/>  */}

//         {/* <Aadhar/> */}

    
//        {/* <TCard/> */}
//        {/* <Toggling/> */}

//        {/* <DisplayQuestion/> */}

//        {/* <DisplayAllQuestion/> */}

//      {/* <UseRef/> */}

//      {/* <UseEffectCounter/> */}
//      {/* <Acomp/> */}
//      {/* <ConditionalRendering/>  */}

//      {/* <FormsEx1/> */}

//      {/* <ReactControlledforms/> */}
      
//       {/* <UncontrolleForms/> */}
     

//      {/* <ProjectApp/> */}
       

//       <StudentCRUD />




        
    

//    </React.Fragment>
//    )
//  }
//  export default App







// This is my Project 

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import Cart from "./Pages/Cart";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Footer from "./components/Footer";

function App() {
  const [cartList, setCartList] = useState([]);

  const addToCart = (item) => {
    setCartList((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) =>
          i.name === item.name
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (item) => {
    setCartList((prev) =>
      prev
        .map((i) =>
          i.name === item.name
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/menu"
          element={
            <Menu
              cartList={cartList}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        {/* ✅ PASS FUNCTIONS TO CART */}
        <Route
          path="/cart"
          element={
            <Cart
              cartList={cartList}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;


