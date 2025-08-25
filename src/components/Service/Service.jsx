import React from "react";
import "./Service.css";
import vehicle from '../../utils/vehicle.jpg';
import visitor from '../../utils/visitor.jpg';
import staff from '../../utils/staff.jpg';
import access from '../../utils/access.jpg';


const servicesData = [
  {
    title: "Vehicle Docking",
    image: vehicle, 
  },
  {
    title: "Staff Ingress",
    image:staff,
  },
  {
    title: "Access Control System",
    image: access,
  },
  {
    title: "Visitor Access Management",
    image: visitor,
  },
];

const Service = () => {
  return (
    <section className="services-section">
      <div className="services-container">
        <h2 className="services-title">Services</h2>
        <p className="services-description">
          This is your Services section. This is a great place to give more
          information about the services you provide. You can write a general
          description of what your business offers then add more details below.
          This section can be adapted for your website.
        </p>
        <p className="services-description">
          You may choose to highlight other things like courses or programs, or
          to share special features about your business that you want to
          promote. Double click on the text box to edit the text and make it
          your own.
        </p>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <img src={service.image} alt={service.title}  className="Img"/>
              <h3>{service.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
