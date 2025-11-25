import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-info">
          <h3>Meal Master</h3>
          <p>Email: shraddhakupekar@gmail.com</p>
          <p>Contact: 7745014828</p>
          <p>Gadhinglaj, Kolhapur, India</p>
        </div>

        <div className="subscribe">
          <h4>Subscribe <span>Newsletter</span></h4>
          <div className="subscribe-box">
            <input type="email" placeholder="Example@email.com" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Powered by <b>Meal Master</b></p>
      </div>
    </footer>
  );
};

export default Footer;
