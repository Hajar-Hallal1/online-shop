import React from "react";
import { Carousel } from "react-bootstrap";

function CarouselImage(){
    return (
      <Carousel className="carousel">
        <Carousel.Item>
        <div className="slide-container">
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/Heaz's Packaging Design For OL-Lab Is As Clean As The Product Within.jpeg"
          alt="First slide"
          
        />
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/Sioris_ Cruelty Free Korean Skincare, Vegan Skincare.jpeg"
          alt="First slide"
        />
        </div>
      </Carousel.Item>
        <Carousel.Item>
        <div className="slide-container">
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/The Ordinary.jpeg"
          alt="Second slide"
          
        />
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/Abib minimal holiday.jpeg"
          alt="Second slide"
        />
        </div>
      </Carousel.Item>
       <Carousel.Item>
        <div className="slide-container">
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/frag2 (1).jpeg"
          alt="Third slide"
          
        />
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/frag1.png"
          alt="third slide"
        />
        </div>
      </Carousel.Item>
        <Carousel.Item>
        <div className="slide-container">
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/Buy Your Happiness Now (6).png"
          alt="Fourth slide"
          
        />
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/Best Woodsy Perfumes_10 Most Qualified Picks - Grooming Wise.jpeg"
          alt="Fourth slide"
        />
        </div>
      </Carousel.Item>
        <Carousel.Item>
        <div className="slide-container">
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/makeup.png"
          alt="Fifth slide"
          
        />
        <img
          className="d-block w-100 image-duo"
          src="./src/assets/images/Top 7 best Selling Makeup Brands _ Beauty Guide.jpeg"
          alt="Fifth slide"
        />
        </div>
      </Carousel.Item>
      
    </Carousel>
    );
}
export default CarouselImage;