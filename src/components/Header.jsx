import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import SearchInput from './SearchInput';
import { useCart } from "./CartContext";
import AllProducts from "./AllProducts"; 
import SkinCare from "./SkinCare";

function Header(){
    const { openCart } = useCart();
    
    return(
    <div>
    <div className="topHeader"><p>Free Delivery For Orders Above $50!</p></div>
    <header>
        <p className="logo"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-magic" viewBox="0 0 16 16">
        <path d="M9.5 2.672a.5.5 0 1 0 1 0V.843a.5.5 0 0 0-1 0zm4.5.035A.5.5 0 0 0 13.293 2L12 3.293a.5.5 0 1 0 .707.707zM7.293 4A.5.5 0 1 0 8 3.293L6.707 2A.5.5 0 0 0 6 2.707zm-.621 2.5a.5.5 0 1 0 0-1H4.843a.5.5 0 1 0 0 1zm8.485 0a.5.5 0 1 0 0-1h-1.829a.5.5 0 0 0 0 1zM13.293 10A.5.5 0 1 0 14 9.293L12.707 8a.5.5 0 1 0-.707.707zM9.5 11.157a.5.5 0 0 0 1 0V9.328a.5.5 0 0 0-1 0zm1.854-5.097a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L8.646 5.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0l1.293-1.293Zm-3 3a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L.646 13.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0z"/>
        </svg>ALOHOMORA</p>
        
        {/*<div class="menu-icon" id="menu-icon" onclick="toggleMenu()">☰</div>*/}

        <nav className="navbar" id="navbar">
            
           <div className="searchBar">
            <SearchInput/>
            {/*<div>B3MALO BS 3ABE DATA BDO API YMKN 3CHEN Y7SAL L USER 3L DATA LI 3MELA SEARCH</div>*/}
           </div>
           <button style={{border: "none", backgroundColor: "transparent"}} onClick={openCart}><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="black" class="bi bi-cart4" viewBox="0 0 16 16">
            <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l.5 2H5V5zM6 5v2h2V5zm3 0v2h2V5zm3 0v2h1.36l.5-2zm1.11 3H12v2h.61zM11 8H9v2h2zM8 8H6v2h2zM5 8H3.89l.5 2H5zm0 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0"/>
            </svg>
           </button>
           <Link to = "/register"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="black" class="bi bi-person-fill" viewBox="0 0 16 16">
           <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
           </svg><span className="sign-in">Sign in</span></Link>
        </nav>
    </header>
    <div className="product-category">
        <Link to="/">Home</Link>
        <HashLink smooth to="/#new">New</HashLink>
        <Link to="/all-products">All Products</Link>
        <Link to="/skin-care">Skin Care</Link>
        <Link to="/makeup">Makeup</Link>
        <Link to="/fragrance">Fragrance</Link>
    </div>
    </div>

    );
}
export default Header;