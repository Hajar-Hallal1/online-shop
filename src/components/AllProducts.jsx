import React from "react";
import products from "./allExistingProducts";
import Footer from "./Footer";
import ProductCard from "./ProductCard";
import createCard from "./CreateCard";

function AllProducts(){
    <createCard/>
    return (
        <>
        <div className="category-container">
            <div className="category-area">
               {products.map(createCard)}
            </div>
            
        </div>
        <Footer/>
        </>
    );
}

export default AllProducts;