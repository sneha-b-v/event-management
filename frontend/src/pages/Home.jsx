import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Home() {
  const [events, setEvents]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    axios
      .get(`${API}/events`)
      .then((res) => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load events. Make sure the backend is running.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading-text">Loading events...</p>;
  if (error)   return <p className="error-msg">{error}</p>;

  return (
    <div>
      <h2 className="page-title">Upcoming Events</h2>

      {events.length === 0 ? (
        <div className="empty-state">
          <p>No events found.</p>
        </div>
      ) : (
        <div className="events-grid">
          {events.map((event) => (
            <div className="event-card" key={event._id}>
              <img src={event.image} alt={event.title} />
              <div className="event-card-body">
                <h3>{event.title}</h3>
                <p>{event.description.slice(0, 100)}...</p>
                <div className="event-meta">
                  <span>📅 {new Date(event.date).toDateString()}</span>
                  <span>📍 {event.venue}</span>
                </div>
                <Link to={`/events/${event._id}`} className="btn btn-primary">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
