import React, { createContext } from "react";
import allProducts from "../Asserts/ProductsData";

export const ProductContext = createContext(null);

const ProductContextProvider = (props) => {
  const contextValue = { allProducts };
  return (
    <ProductContext.Provider value={contextValue}>
      {props.children}
    </ProductContext.Provider>
  );
};

export default ProductContextProvider;
