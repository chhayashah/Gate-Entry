// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Clients from './components/Client/Client';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Home from './components/Home/Home';
import Navbar from './components/Navbar/Navbar';
import Portfolio from './components/Portfolio/Portfolio';
import Service from './components/Service/Service';
import Vision from './components/Vision/Vision';
// import Login from "./components/Navbar/Login";
// import Signup from "./components/Navbar/Signup";

function App() {
  return (
    <div className="App">
    
      <Navbar />
      <Home />
      <Service />
      <Vision />
      <Portfolio />
      <Clients />
      <Contact />
      <Footer/>
      
      
      {/* <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup/>}/>
      </Routes> */}
      
      </div>
  );
}

export default App;
