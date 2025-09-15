import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";  

const Layout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet /> 
        {/* 👆 This is where your page.jsx content will load */}
      </main>
      <Footer />
    </>
  );
};

export default Layout;
