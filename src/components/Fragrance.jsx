import React from "react";
import createCard from "./CreateCard";
import products from "./allExistingProducts";
import Footer from "./Footer";

function Fragrance(){
    const fragrance = products.filter((item) => item.category === "fragrance");
   <createCard/>
    return (
    <>
      <div className="category-container">
        <div className="category-area">
            {fragrance.map(createCard)}
        </div>
      </div>
      <Footer/>
    </>
    );
}

export default Fragrance;