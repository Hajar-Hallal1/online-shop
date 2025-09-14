import React from "react";

function OfferBanner(){
    return(
        <div className="offer-banner">
            <div>
                <img src="../src/assets/images/offer.jpeg" alt="offer" />
            </div>
            <div className="offer-description">
                <img src="../src/assets/images/gb.jpg" alt="offer" />
                {/*<p>50% <span style={{fontWeight: "bold"}}>OFF</span></p>
                <p className="offer-title">Citrus Delight <span style={{fontWeight: "bold"}}>Vitamin C</span> Serum</p><br/>
                <p><span style={{textDecoration: "line-through", color: "grey"}}>30$</span>     15$</p>*/}
            </div>
        </div>
    )
}

export default OfferBanner;