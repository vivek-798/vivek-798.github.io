import React, { useEffect, useRef } from "react";
import "./page.css";
import herobg from "../../../src/App/Asserts/bg1.png";
import data_product from "../Asserts/products/data"
import { Link } from "react-router-dom";
import Item from "../../App/Items/Item";
import Offers from "../Offers/Offers";

const Page = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.3 } // 30% visible triggers animation
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => {
      if (contentRef.current) observer.unobserve(contentRef.current);
    };
  }, []);

  return (
    <>
      <section className="hero">
        <img src={herobg} alt="Hero Background" />
        <div ref={contentRef} className="hero-content">
          <h1>Where Happy Kids Begin Their Journey</h1>
          <p>
            Discover a world of joy, comfort, and fun for your little ones. We
            have everything from essential baby gear to playful toys.
          </p>
          <Link to="/contact">
            <button>Visit Our Mall</button>
          </Link>
        </div>
      </section>
      <section className="featured_products">
        <h1>Popular products</h1>
        <hr />
        <p className="p">Check out some of our most loved items, hand-picked for you and your little stars.</p>
        <div className="popular_item">
          {data_product.map((product, i) => (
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
        <Link to="/products">
        <button>View More</button>
      </Link>
      </section>
      <section className="testimonials">
        <div className="cards">
          <div className="card1">
            <h3 className="name">anith guptha</h3>
            <p>
              this is the best mall,in the karimnagar i get everything in this.
            </p>
          </div>
          <div className="card2">
            <h3 className="name">sravanthi</h3>
            <p>
              good quality with best prices,value for money .
            </p>
          </div>
          <div className="card3">
            <h3 className="name">shiva kumar</h3>
            <p>
              my children love this mall,my 4years kid is really happy.
            </p>
          </div>
          <div className="card4">
            <h3 className="name">sanjey kumar</h3>
            <p>
              they focuses on customers satisfaction rather than sales,receiving is great.
            </p>
          </div>
          <div className="card5">
            <h3 className="name">sanjey kumar</h3>
            <p>
              they focuses on customers satisfaction rather than sales,receiving is great.
            </p>
          </div>
          <div className="card6">
            <h3 className="name">sanjey kumar</h3>
            <p>
              they focuses on customers satisfaction rather than sales,receiving is great.
            </p>
          </div>
          <div className="card7">
            <h3 className="name">sanjey kumar</h3>
            <p>
              they focuses on customers satisfaction rather than sales,receiving is great.
            </p>
          </div>
          <div className="card8">
            <h3 className="name">sanjey kumar</h3>
            <p>
              they focuses on customers satisfaction rather than sales,receiving is great.
            </p>
          </div>
          <div className="card9">
            <h3 className="name">sanjey kumar</h3>
            <p>
              they focuses on customers satisfaction rather than sales,receiving is great.
            </p>
          </div>
          

        </div>
      </section>
      <Offers/>
    </>
  );
};

export default Page;
