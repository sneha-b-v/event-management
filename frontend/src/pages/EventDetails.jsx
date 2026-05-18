import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function EventDetails() {
  const { id } = useParams();

  const [event,   setEvent]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  // Form state
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [phone,   setPhone]   = useState("");

  // Feedback state
  const [submitting, setSubmitting] = useState(false);
  const [success,    setSuccess]    = useState("");
  const [formError,  setFormError]  = useState("");

  useEffect(() => {
    axios
      .get(`${API}/events/${id}`)
      .then((res) => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Event not found or server error.");
        setLoading(false);
      });
  }, [id]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setSuccess("");
    setFormError("");

    if (!name || !email || !phone) {
      setFormError("All fields are required.");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(`${API}/registrations`, {
        name,
        email,
        phone,
        eventTitle: event.title,
      });
      setSuccess(`You have successfully registered for "${event.title}"!`);
      setName("");
      setEmail("");
      setPhone("");
    } catch (err) {
      setFormError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="loading-text">Loading event details...</p>;
  if (error)   return <p className="error-msg">{error}</p>;

  return (
    <div>
      <Link to="/" className="back-link">← Back to Events</Link>

      <div className="event-detail-wrapper">
        {/* Event Info */}
        <div className="event-detail-card">
          <img src={event.image} alt={event.title} />
          <div className="event-detail-info">
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <div className="detail-row">
              <span>📅 {new Date(event.date).toDateString()}</span>
              <span>📍 {event.venue}</span>
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <div className="register-form-card">
          <h3>Register for this Event</h3>

          {success  && <p className="success-msg">{success}</p>}
          {formError && <p className="error-msg">{formError}</p>}

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Registering..." : "Register Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
