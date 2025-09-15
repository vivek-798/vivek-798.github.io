import React from "react";
import offerBg from "../../App/Asserts/products/offers_bg.mp4";
import dasara from "../../App/Asserts/products/Dasara";
import Item from "../../App/Items/Item";
import "./OfferProducts.css"; // make sure you add css

const OfferProducts = () => {
  return (
    <div className="offerproducts">
      {/* Background video */}
      <video
        className="offer-video"
        src={offerBg}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="video-overlay"></div>

      {/* Products */}
      <div className="products-row">
        {dasara.map((product, i) => (
          <Item
            key={i}
            id={product.id}
            name={product.name}
            image={product.image}
            old_price={product.old_price}
            new_price={product.new_price}
          />
        ))}
      </div>
    </div>
  );
};

export default OfferProducts;
