import React from "react";
import "./Offers.css";
import offers_banner from "../Asserts/products/offers_banner.png";
import OfferProducts from "../../components/OfferProducts/OfferProducts";


const Offers = () => {
  return (
    <section className="offers">
      {/* Banner Section */}
      <div className="banner-section">
        <img src={offers_banner} alt="Offers Banner" className="offers-img" />

        {/* Dark overlay layer */}
        <div className="overlay"></div>

        <div className="offers-content">
          <h2>Special Offers Just for You 🎉</h2>
          <p>Grab the best deals on kids products today!</p>
          <button>Shop Now</button>
        </div>
      </div>

      {/* Product Offers Section */}
      
      <OfferProducts/>
    </section>
  );
};

export default Offers;
