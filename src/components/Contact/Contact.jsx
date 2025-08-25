import React from "react";
import "./Contact.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaThumbsUp } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-card">
        <FaMapMarkerAlt className="contact-icon" />
        <h3>Address</h3>
        <p>
          Shivalay, Beside Tulip Society, Near Bachpan School, Kanchan Vihar,
          VijayNagar, Jabalpur, Madhya Pradesh 482002
        </p>
      </div>

      <div className="contact-card">
        <FaPhoneAlt className="contact-icon" />
        <h3>Phone</h3>
        <p>+91-9630114419</p>
      </div>

      <div className="contact-card">
        <FaEnvelope className="contact-icon" />
        <h3>Email</h3>
        <p>info@innovestigio.com</p>
      </div>

      <div className="contact-card">
        <FaThumbsUp className="contact-icon" />
        <h3>Connect</h3>
        <div className="social-icons">
          <a href="https://www.facebook.com/Innovestigia"><FaFacebook /></a>
          <a href="https://www.twitter.com/"><FaTwitter /></a>
          <a href="https://www.linkedin.com/company/innovestigialtd/posts/?feedView=all"><FaLinkedin /></a>
          <a href="https://www.instagram.com/"><FaInstagram /></a>
        </div>
      </div>
    </section>
  );
}
