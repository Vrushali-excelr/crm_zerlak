import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Features from './pages/Features';
import Services from './pages/Services';
import About from './pages/About';
import Demo from './pages/Demo'; // Import the new Demo page
import './App.css';

function App() {
  return (
    <Router>
      <div className="zerlak-app">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/demo" element={<Demo />} /> {/* Add the route */}
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;