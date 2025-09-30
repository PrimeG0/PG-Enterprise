import { useState } from "react";
import "./Navbar.css";
import { Routes, Route, useNavigate } from 'react-router-dom'

const Navbar = () => {

const navigate = useNavigate();
  return (
    <nav className="navbar">
      <ul className="Logo">PG Enterprise</ul>
      <ul>
        <li onClick={() => navigate('/')} className="items">Home</li>
        <li onClick={() => navigate('/corporate')} className="items">Corporate Videos</li>
        <li className="items">Advertisements</li>
        <li className="items">Infographics</li>
      </ul>
      <span className="About">About Us</span>
    </nav>
  );
};

export default Navbar;
