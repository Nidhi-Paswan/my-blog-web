import React from 'react';
import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Bloglist from './components/Bloglist';
import Footer from './components/Footer';
import Home from "./pages/Home";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <>
      <Navbar />
      <Bloglist/>
      <Footer />
    </>
  );
}

export default App;
