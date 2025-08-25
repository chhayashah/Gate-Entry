
import React, { useState } from 'react';
import "./Navbar.css";
// import { Link } from "react-router-dom";

const Navbar = () => {
  const [activeModal, setActiveModal] = useState(null);
   

    const openModal = (type) => {
    setActiveModal(type);
  };

  const closeModal = () => setActiveModal(null);

  return (
    <>
      <nav className='navbar'>
       <div className="navbar-logo">@Innovestigia.com</div>
       
        
      <div className="navbar-links">
        {/* <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link> */}
          <button  type="button" onClick={() => openModal('login')} className="nav-btn login">Login</button>
          <button type="button" onClick={() => openModal('signup')} className="nav-btn signup">Signup</button>
        <a href="/menu">Menu</a>
      </div>
      </nav>

        {/* LOGIN MODAL */}
      {activeModal === 'login' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Login</h2>
            <form>
              <label>Email:</label>
              <input type="email" placeholder="Enter email" required />
              <label>Password:</label>
              <input type="password" placeholder="Enter password" required />
              <button type="submit">Login</button>
            </form>
            <button className="close-btn" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}

      
      {/* SIGNUP MODAL */}
      {activeModal === 'signup' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Signup</h2>
            <form>
              <label>Name:</label>
              <input type="text" placeholder="Enter name" required />
              <label>Email:</label>
              <input type="email" placeholder="Enter email" required />
              <label>Password:</label>
              <input type="password" placeholder="Enter password" required />
              <button type="submit">Signup</button>
            </form>
            <button className="close-btn" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </>

    
    
  )
}

export default Navbar