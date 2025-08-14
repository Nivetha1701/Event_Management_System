import React from "react";
import "../Styles/LandingPage.css";
import bgImage from "../Images/landing_bg.jpg"; 
import logoImage from "../Images/event_logo.png";
import Events from "./Events";
import About from "./About";
import Contact from "./Contact";

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo-container">
          <img src={logoImage} alt="Occasio logo" className="logo-img" />
        </div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="nav-buttons">
          <a href="/login" className="btn">Login</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="hero-section"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Plan. Book. Celebrate.</h1>
          <p className="hero-subtitle">Your one-stop solution for unforgettable events</p>
          <a href="#events" className="hero-btn">Explore Events</a>
        </div>

        {/* Floating 3D Cards */}
        <div className="floating-cards">
          <div className="card">🎤 Live Concerts</div>
          <div className="card">🎉 Corporate Events</div>
          <div className="card">💍 Weddings</div>
          <div className="card">🎭 Cultural Shows</div>
        </div>
      </section>

      {/* Events Section */}
      <Events />
      <About/>
      <Contact/>
    </div>
  );
}

export default LandingPage;
