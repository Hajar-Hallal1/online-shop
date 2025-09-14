import React from "react";
import ProductCard from "./ProductCard";
import {Swiper, SwiperSlide} from "swiper/react";
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {EffectCoverflow, Pagination, Navigation} from 'swiper/modules';
import bestSellersProducts from "../components/bestSellersProducts";


function BestSellers(){
    function createCard(product){
    return(
      <SwiperSlide>
      <ProductCard
        key={product.id}
        id={product.id} 
        name={product.name}
        price={product.price}
        image={product.imageURL}
      />
      </SwiperSlide>
    );
    }

    return (
    <div className="swiper-container">
        <h1 className="best-sellers-heading">Best Sellers</h1>
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          loop={true} 
          loopedSlides={10}
          slidesPerView={'5'}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false
          }}
          navigation={true}
          
          modules={[EffectCoverflow, Pagination, Navigation]}
          className="swiper-properties"
        >
          {bestSellersProducts.map(createCard)}
        </Swiper>
    </div>
    );
}

export default BestSellers;

