import React, {useState} from "react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";

const CartDrawer = () => {
  const navigate = useNavigate();
  const { cart, changeQuantity, isOpen, closeCart } = useCart();

  return (
    <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
      <div className="cart-header">
        <h2>Your Cart: ({cart.length})</h2>
        <button className="close-btn" onClick={closeCart}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="black" class="bi bi-x-lg" viewBox="0 2 16 16">
        <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
        </svg>
        </button>
      </div>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <div className="cart-item-name-quantity">
                    <h4>{item.name}</h4>
                    <div className="quantity-buttons">
                      <button onClick={() => changeQuantity(item.id, -1)}>–</button>
                        <span style={{fontWeight: "500"}}>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </div>
                    
                </div>
                <div className="cart-item-price">
                  <p>${item.price}</p>
                </div>
              </div>
            </div>
          ))}
          <h3 className="cart-total">Total: ${cart.reduce((total, item) => total + item.price * item.quantity, 0)}</h3>
          <button onClick={() => navigate("/login", { state: { fromCheckout: true }})} className="checkout-btn">CHECKOUT</button>
          
        </>
      )}
    </div>
  );
};

export default CartDrawer;


