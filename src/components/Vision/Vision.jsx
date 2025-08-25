import React from "react";
import "./Vision.css";
import vision from '../../utils/vision.jpg'

const Vision = () => {
  return (
    <section className="vision-section">
      <div className="vision-container">
        
        
        <div className="vision-image">
          <img src={vision} alt="Our Vision" />
        </div>

        
        <div className="vision-content">
          <h2 className="vision-heading">Our Vision</h2>
          <h3 className="vision-subheading">
            Empower Secure Access with Smart Simplicity
          </h3>
          <p className="vision-description">
            Our vision is to provide safe, fast, and contactless gate entry
            solutions. We aim to make security smarter and easier for
            communities, businesses, and workplaces.
          </p>
          <button className="vision-button">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default Vision;
