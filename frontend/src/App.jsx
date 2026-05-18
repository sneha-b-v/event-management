import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import EventDetails from "./pages/EventDetails";
import Registrations from "./pages/Registrations";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/events/:id"        element={<EventDetails />} />
          <Route path="/registrations"     element={<Registrations />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
