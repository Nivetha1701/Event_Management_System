import React from "react";
import "../Styles/About.css";
import aboutImage from "../Images/about.jpg"; 
import { FaRegCalendarCheck, FaHeart, FaUsers } from "react-icons/fa";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-text">
          <h2 className="about-title">About <span>Occasio</span></h2>
          <div className="title-underline"></div>
          <p className="about-description">
            At <strong>Occasio</strong>, we turn your special moments into unforgettable
            experiences. From weddings to corporate events, we blend creativity,
            elegance, and precision to craft events that reflect your unique style.
          </p>
          <div className="about-icons">
            <div className="about-feature">
              <FaRegCalendarCheck className="feature-icon" />
              <p>Perfect Planning</p>
            </div>
            <div className="about-feature">
              <FaHeart className="feature-icon" />
              <p>Memorable Moments</p>
            </div>
            <div className="about-feature">
              <FaUsers className="feature-icon" />
              <p>Dedicated Team</p>
            </div>
          </div>
        </div>

        <div className="about-image-container">
          <img src={aboutImage} alt="About Occasio" className="about-image" />
          <div className="image-overlay"></div>
        </div>
      </div>
    </section>
  );
};

export default About;
