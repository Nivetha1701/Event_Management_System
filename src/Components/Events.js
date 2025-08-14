import React from "react";
import "../Styles/Events.css";
import weddingImg from "../Images/wedding.jpg";
import birthdayImg from "../Images/birthday.jpg";
import corporateImg from "../Images/corporate.jpg";
import concertImg from "../Images/concert.jpg";


const Events = () => {
  const eventList = [
    {
      id: 1,
      name: "Weddings",
      description: "Plan your dream wedding with our expert services.",
      image: weddingImg
    },
    {
      id: 2,
      name: "Birthday Parties",
      description: "Celebrate your special day with unforgettable moments.",
      image: birthdayImg
    },
    {
      id: 3,
      name: "Corporate Events",
      description: "Professional event planning for your business needs.",
      image: corporateImg
    },
    {
      id: 4,
      name: "Concerts & Shows",
      description: "Enjoy live performances with perfect arrangements.",
      image: concertImg
    }
  ];

  return (
    <section className="events-section">
      <h2 className="events-title">Our Events</h2>
      <div className="events-container">
        {eventList.map((event) => (
          <div key={event.id} className="event-card">
            <img src={event.image} alt={event.name} className="event-image" />
            <div className="event-content">
              <h3>{event.name}</h3>
              <p>{event.description}</p>
              <button className="view-btn">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;
