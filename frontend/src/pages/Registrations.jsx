import React, { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Registrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState("");

  const fetchRegistrations = () => {
    axios
      .get(`${API}/registrations`)
      .then((res) => {
        setRegistrations(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load registrations. Make sure the backend is running.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this registration?")) return;
    try {
      await axios.delete(`${API}/registrations/${id}`);
      setRegistrations((prev) => prev.filter((r) => r._id !== id));
    } catch {
      alert("Failed to delete registration.");
    }
  };

  if (loading) return <p className="loading-text">Loading registrations...</p>;
  if (error)   return <p className="error-msg">{error}</p>;

  return (
    <div>
      <h2 className="page-title">All Registrations</h2>

      {registrations.length === 0 ? (
        <div className="empty-state">
          <p>No registrations yet. Register for an event first!</p>
        </div>
      ) : (
        <table className="registrations-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Event</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg, index) => (
              <tr key={reg._id}>
                <td data-label="#">{index + 1}</td>
                <td data-label="Name">{reg.name}</td>
                <td data-label="Email">{reg.email}</td>
                <td data-label="Phone">{reg.phone}</td>
                <td data-label="Event">{reg.eventTitle}</td>
                <td data-label="Date">
                  {new Date(reg.createdAt).toLocaleDateString()}
                </td>
                <td data-label="Action">
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(reg._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Registrations;
