import React from 'react';
import './Home.css';

const Home = () => {
  return (
      <>
          <section className="home-section">
      <div className="home-header">
        <h1>Gate Entry / Security</h1>
        <hr />
      </div>
      <div className="home-container">
        <div className="home-left">
          <img 
            src="https://cdn.pixabay.com/photo/2021/08/04/13/06/software-developer-6521720_1280.jpg"
            alt="Gate Entry Security"
          />
        </div>
        <div className="home-right">
          <h2>Crafting Seamless Experiences</h2>
          <p>
            At Gate Entry, we specialize in designing intuitive user interfaces 
            for web application login pages. Our focus is to create elegant 
            designs that enhance user experience for employees and visitors.
          </p>
        </div>
      </div>
    </section>
          {/* <section className="home-section">
        <h1 className="home-title">Gate Entry Security</h1>
      <div className="home-container">
        <div className="home-left">
          <img 
            src="https://cdn.pixabay.com/photo/2021/08/04/13/06/software-developer-6521720_1280.jpg" 
            alt="Gate Entry Security"
          />
        </div>
        <div className="home-right">
          
          <h2>Crafting Seamless Experiences</h2>
          <p>
            At Gate Entry, we specialize in designing intuitive user interfaces 
            for web application login pages. Our focus is to create elegant 
            designs that enhance user experience for employees and visitors.
          </p>
        </div>
      </div>
    </section> */}
    </>
  )
}

export default Home