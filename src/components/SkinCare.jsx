import React from "react";
import createCard from "./CreateCard";
import products from "./allExistingProducts";
import Footer from "./Footer";

function SkinCare(){
    const skincare = products.filter((item) => item.category === "skin care");
   <createCard/>
    return (
    <>
      <div className="category-container">
        <div className="category-area">
            {skincare.map(createCard)}
        </div>
      </div>
      <Footer/>
    </>
    );
}

export default SkinCare;