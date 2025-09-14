import React from "react";
import ProductCard from "./ProductCard";

function createCard(product){
        return (
        <ProductCard
          key={product.id}
          id={product.id} 
          name={product.name}
          price={product.price}
          image={product.imageURL}
        />
        );
}
export default createCard;