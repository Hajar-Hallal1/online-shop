import React from "react";
import createCard from "./CreateCard";
import products from "./allExistingProducts";
import Footer from "./Footer";

function Makeup(){
    const makeup = products.filter((item) => item.category === "makeup");
   <createCard/>
    return (
    <>
      <div className="category-container">
        <div className="category-area">
            {makeup.map(createCard)}
        </div>
      </div>
      <Footer/>
    </>
    );
}

export default Makeup;