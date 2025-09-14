import React, {useState} from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Header from "./components/Header";
import CarouselImage from "./components/CarouselImage";
import BestSellers from "./components/BestSellers";
import NewestProducts from './components/NewestProducts';
import OfferBanner from './components/OfferBanner';
import MoreImages from './components/MoreImages';
import Footer from './components/Footer';
import { CartProvider } from './components/CartContext';
import CartDrawer from './components/CartDrawer';
import AllProducts from './components/AllProducts';
import SkinCare from "./components/SkinCare";
import Makeup from './components/Makeup';
import Fragrance from './components/Fragrance';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import CheckoutForm from './components/CheckoutForm';
import ProductDetails from './components/ProductDetails';

function App() {
  return (
    <CartProvider>
    <Router>
    <Header/>
    <Routes>
      <Route
        path="/"
        element={
          <>
          <CarouselImage/>
          <BestSellers/>
          <OfferBanner/>
          <NewestProducts/>
          <MoreImages/>
          <Footer/>
          </>
        }
        />
        <Route path="/all-products" element={<AllProducts/>}/>
        <Route path="/skin-care" element={<SkinCare/>}/>
        <Route path="/makeup" element={<Makeup/>}/>
        <Route path="/fragrance" element={<Fragrance/>}/>
        <Route path="/login" element={<LoginForm/>}/>
        <Route path="/register" element={<RegisterForm/>}/>
        <Route path="/checkout" element={<CheckoutForm/>}/>
        <Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
      <CartDrawer/>
    </Router>
    </CartProvider>
    
  )
}

export default App;
