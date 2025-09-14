import React from "react";
import { useCart } from "./CartContext";
import { Link } from "react-router-dom";

function ProductCard(props){
  const { addToCart } = useCart();
  const product = {
    id: props.id,
    name: props.name,
    price: props.price,
    image: props.image,
  };
    return (
      <div className="card">
        <div className="card-container">
            <Link to = {`/product/${props.id}`}>
              <img src={props.image} alt="..."/>
            </Link>
            <div className="card-description">
                <Link to={`/product/${props.id}`}>
                  <p className="product-name">{props.name}</p>
                </Link>
               {/*<p className="product-name">{props.name}</p>*/}
               <button className="card-price" onClick={() => addToCart(product)}>
                <span>Add to Cart</span>
                <span className="font-semibold">${props.price}</span>
               </button>
            </div>

        </div>
      </div>
    );
}
export default ProductCard;