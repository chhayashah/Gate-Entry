import React from "react";
import "./Portfolio.css";
import canteen from '../../utils/canteen.jpg'

const projects = [
  {
    title: "Ticketing System",
    img: "https://www.smartsight.in/wp-content/uploads/2020/11/helpdesk-ticketing-system-02.jpg",
    desc: "A ticketing system is a tool used to manage, track, and resolve customer or internal support requests efficiently. It helps streamline communication, assign tasks, and monitor progress to ensure timely issue resolution."
  },
  {
    title: "Intercar Parts",
    img: "https://i.ebayimg.com/images/g/Us8AAOSwGUNgxypp/s-l1600.jpg",
    desc: "Intercar Parts (ICP) system ensures secure inventory management by implementing strict access controls and user authentication. It protects sensitive data related to automotive parts from unauthorized access and potential breaches."
  },
  {
    title: "Security Management",
    img: "https://techcarrot.ae/wp-content/uploads/2022/08/ISMS-02.jpg",
    desc: "Heading 5Security management involves implementing policies, procedures, and controls to protect systems, data, and resources from unauthorized access, breaches, and threats. It ensures confidentiality, integrity, and availability of information while mitigating risks effectively."
  },
  {
    title: "Canteen Management",
    img: canteen,
    desc: "A Canteen Management System with security ensures safe handling of user data, secure payment processing, and controlled access to staff and customers. It prevents unauthorized access, protects financial transactions, and maintains data privacy through authentication and encryption measures."
  }
];

const Portfolio = () => {
  return (
    <section className="portfolio">
      <h1 className="portfolio-main-title">My Portfolio</h1>
      <p className="portfolio-intro">
        Welcome to my portfolio. Here you’ll find a selection of my work. Explore my projects to learn more about what I do.
      </p>

      {projects.map((project, index) => (
        <div
          key={index}
          className={`portfolio-item ${index % 2 === 0 ? "left" : "right"}`}
        >
          <div className="portfolio-image">
                  <img src={project.img} alt={project.title} />
                   {/* <img
    src={project.img}
    alt={project.title}
    className={project.title === "Intercar Parts" ? "large-img" : ""}
  /> */}
          </div>
          <div className="portfolio-desc">
            <h2>{project.title}</h2>
            <p>{project.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Portfolio;
