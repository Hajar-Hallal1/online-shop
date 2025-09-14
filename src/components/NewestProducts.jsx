import React, {Component} from "react";
import newProducts from "./new";
import ProductCard from "./ProductCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BiChevronLeft } from "react-icons/bi";
import { BiChevronRight } from "react-icons/bi";
import createCard from "./CreateCard";

function SampleNextArrow(props) {
  const {onClick } = props;
  return (
    <div
      className="next-arrow"
    
      onClick={onClick}
    >
    <BiChevronRight/>
    </div>
  );
}

function SamplePrevArrow(props) {
  const {onClick } = props;
  return (
    <div
      className="prev-arrow"
      onClick={onClick}
    >
      <BiChevronLeft/>
    </div>
  );
}

function NewestProducts(){
    const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 3,
    arrows: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };
    <createCard/>
    return(
      <div className="new-products-container" id="new">
        <h1 className="new-product-title">Our Newest Products</h1>
        <div className="newest-products-cards">
          <Slider {...settings}>
            {newProducts.map(createCard)}</Slider>
        </div>
          
        
      </div>
    );
}

export default NewestProducts;