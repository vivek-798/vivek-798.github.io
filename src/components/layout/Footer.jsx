import React from "react";
import logo from "../../App/Asserts/logo.svg";
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-col">
        <div className="nav-logo">
          <img src={logo} alt="no logo" />
          <p>Kidzmall</p>
        </div>
        <p>Your one-stop shop for everything cheerful and bright for your little ones. Located in the heart of Karimnagar.</p>
      </div>
      <div className="footer-col">
        <h3 className="contact">Contact Us</h3>
         <ul className="footer-ul">
            <li><strong>Address:</strong> 123 Fun Street, Karimnagar, 505001</li>
            <li><strong>Phone:</strong> +91 12345 67890</li>
            <li><strong>Email:</strong> hello@kidzmall.com</li>
          </ul>
      </div>
      <div className="footer-col">
        
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.908034503792!2d79.1232819153381!3d18.43206498748135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a33da5b81a55555%3A0x297a763844f24ebe!2sKarimnagar%2C%20Telangana%2C%20India!5e0!3m2!1sen!2sus!4v1626284832502!5m2!1sen!2sus"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            title="Google Map of Karimnagar"
          ></iframe>
      </div>
    </div>
  );
};

export default Footer;
