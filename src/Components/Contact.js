import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn
} from "react-icons/fa";
import "../Styles/Contact.css";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* Left Side - Info */}
        <div className="contact-info animate-left">
          <h2>Let’s Create Your Next Big Event</h2>
          <p>
            We’d love to hear from you. Whether it’s a wedding, conference, or festival,
            our team will make it extraordinary.
          </p>

          <div className="info-card small-card">
            <FaPhoneAlt className="icon" />
            <div>
              <h4>Call Us</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-card small-card">
            <FaEnvelope className="icon" />
            <div>
              <h4>Email Us</h4>
              <p>info@occasio.com</p>
            </div>
          </div>

          <div className="info-card small-card">
            <FaMapMarkerAlt className="icon" />
            <div>
              <h4>Visit Us</h4>
              <p>123 Celebration Street, Coimbatore</p>
            </div>
          </div>

          <div className="social-links">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Right Side - Form & Map */}
        <div className="contact-form-container animate-right">
          <form className="contact-form">
            <h3>Send Us a Message</h3>
            <div className="input-group">
              <input type="text" placeholder="Your Name" required />
              <span className="underline"></span>
            </div>
            <div className="input-group">
              <input type="email" placeholder="Your Email" required />
              <span className="underline"></span>
            </div>
            <div className="input-group">
              <input type="text" placeholder="Subject" />
              <span className="underline"></span>
            </div>
            <div className="input-group">
              <textarea placeholder="Your Message" required></textarea>
              <span className="underline"></span>
            </div>
            <button type="submit">Send Message</button>
          </form>

          {/* Map Preview */}
          <div className="map-preview">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.959523776493!2d76.95583241533194!3d11.016844392153868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba857d5c8f9d25b%3A0x2a7555b9d2f9dc7a!2sCoimbatore!5e0!3m2!1sen!2sin!4v1691789656675!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              title="Location Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
