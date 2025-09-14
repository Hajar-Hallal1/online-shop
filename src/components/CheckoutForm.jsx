import React, {use, useState} from "react";
import Footer from "./Footer";

function CheckoutForm(){
    const [fullName, setFullName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");
    const [fromCheckout, setFromCheckout] = useState(false);
    function handleClick(){
      if(fullName.trim() && phoneNumber.trim() && address.trim()){
        alert("Your order has been placed successfully.")
        
        setFromCheckout(true);
      }
      
    }
    return (
        <>
        <div className="checkout-form">
            <form onSubmit={handleClick}>
              <label>Full Name</label>
              <input 
                type="text"
                placeholder="full name"
                onChange={(e)=>{
                    const userName = e.target.value;
                    setFullName(userName);
                }}
                value={fullName}
                required />
                <label>Phone Number</label>
                <input 
                  type="text" 
                  placeholder="phone number"
                  value={phoneNumber}
                  onChange={(e)=>{
                    const userNumber = e.target.value;
                    setPhoneNumber(userNumber);
                  }}
                  />
                <label>Address</label>
                <input
                 type="text"
                 placeholder="address"
                 onChange={(e)=>{
                    const userAddress = e.target.value;
                    setAddress(userAddress);
                 }}
                 value={address}
                 required />
                 <label>Type Of Payment</label>
                 <select name="payment" id="payment" required>
                    <option value="none">please select one</option>
                    <option value="cash">Cash</option>
                    <option value="Visa">Visa card</option>
                    <option value="paypal">Paypal</option>
                </select>
                <button>CHECKOUT</button>
                
            </form>
        </div>
        <Footer/>
        </>
    );
}
export default CheckoutForm;