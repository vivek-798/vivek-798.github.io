import React from "react";
import "./ProductsPageItem.css";
import "./ProductsPageItem.css"; // Make sure the CSS file is also named this way

const ProductsPageItem = (props) => {
  return (
    <div className="productpageitems">
      <img src={props.image.front} alt={props.name} />
      <p>{props.name}</p>
      <p className="description">{props.description}</p>
      <p className="price">{props.price}</p>
      <p className="stock">only left {props.stock}</p>
    </div>
  );
};

export default ProductsPageItem;
