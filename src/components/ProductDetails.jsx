import React from "react";
import { useParams } from "react-router-dom";
import products from "./allExistingProducts";
import { useCart } from "./CartContext";

function ProductDetails(){
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();

  if (!product) {
    return <h2>Product not found</h2>;
  }

    return (
    <div className="product-details">
      <div className="product-image">
        <img src={product.imageURL} alt={product.name} />
      </div>
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="description">{product.description}</p>
        <p className="price">${product.price}</p>
        <button className="add-btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
export default ProductDetails;

