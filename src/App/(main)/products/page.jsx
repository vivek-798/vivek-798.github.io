"use client";
import React, { useContext } from "react";
import "./products.css";
import { ProductContext } from "../../Context/ProductContext";
import ProductsPageItem from "../../Items/ProductsPageItem";

const ProductsPage = (props) => {
  const { allProducts } = useContext(ProductContext);

  if (!allProducts) {
    return <div>Loading...</div>; // Or some other loading state
  }

  return (
    <div className="shopcategory-indexsort">
      <div className="shopcategory-products">
        {allProducts
          .filter((item) => props.category === item.category)
          .map((item) => (
            <ProductsPageItem
              key={item.id}
              id={item.id}
              name={item.name}
              description={item.description}
              image={item.images}
              price={item.price}
              stock={item.stock}
            />
          ))}
      </div>
    </div>
  );
};

export default ProductsPage;
