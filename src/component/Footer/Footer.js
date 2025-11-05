
import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-column">
          <h3>DORSIN</h3>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Careers</li>
            <li>Contact us</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Information</h3>
          <ul>
            <li>Terms & Condition</li>
            <li>About us</li>
            <li>Jobs</li>
            <li>Bookmarks</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <ul>
            <li>FAQ</li>
            <li>Contact</li>
            <li>Discussion</li>
          </ul>
        </div>

        <div className="footer-column subscribe">
          <h3>Subscribe</h3>
          <p>
            In an ideal world this text wouldn’t exist, a client would acknowledge
            the importance of having web copy before the design starts.
          </p>
          <div className="subscribe-box">
            <input type="email" placeholder="Email" />
            <button>➤</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>2019 - 2020 © Dorsin - Themesbrand</p>
        <div className="cards">
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/09/Mastercard-logo.svg" alt="Mastercard" />
          <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_111x69.jpg" alt="PayPal" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;