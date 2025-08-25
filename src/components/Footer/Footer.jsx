import React from "react";
import "./Footer.css";
import footer from "../../utils/footer.jpg";

export default function Footer() {
  return (
    <footer className="footer-section">
      
      <div className="footer-left">
        <h2>
          Leave us a message <br /> and we'll get back <br /> to you.
        </h2>
        <img src={footer} alt="footer visual" />
      </div>

      
      <div className="footer-right">
        <form className="contact-form">
          <input type="text" placeholder="First Name" required />
          <input type="text" placeholder="Last Name" />
          <input type="email" placeholder="Email *" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Type your message here..." rows="4"></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </footer>
  );
}
