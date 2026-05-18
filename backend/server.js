const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ─── Connect to MongoDB ───────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
    seedEvents();
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ─── Schemas & Models ─────────────────────────────────────────────────────────
const eventSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  date:        { type: String, required: true },
  venue:       { type: String, required: true },
  image:       { type: String, required: true },
});

const registrationSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  email:      { type: String, required: true },
  phone:      { type: String, required: true },
  eventTitle: { type: String, required: true },
  createdAt:  { type: Date, default: Date.now },
});

const Event        = mongoose.model("Event", eventSchema);
const Registration = mongoose.model("Registration", registrationSchema);

// ─── Seed Events ──────────────────────────────────────────────────────────────
const seedData = [
  {
    title:       "AI & ML Workshop",
    description: "A hands-on workshop covering machine learning fundamentals, neural networks, and practical AI applications using Python and TensorFlow.",
    date:        "2025-08-15",
    venue:       "Tech Hub, Bangalore",
    image:       "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  },
  {
    title:       "ReactJS Bootcamp",
    description: "An intensive bootcamp for front-end developers to master React hooks, state management, routing, and building production-ready web apps.",
    date:        "2025-09-05",
    venue:       "Innovation Centre, Mumbai",
    image:       "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
  },
  {
    title:       "Cloud Computing Seminar",
    description: "Explore AWS, Azure, and Google Cloud platforms. Learn about cloud architecture, serverless computing, and deploying scalable applications.",
    date:        "2025-09-20",
    venue:       "Grand Hall, Hyderabad",
    image:       "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
  },
  {
    title:       "Cyber Security Hackathon",
    description: "A 24-hour hackathon where teams compete to find and fix security vulnerabilities, build secure systems, and solve real-world cyber threats.",
    date:        "2025-10-10",
    venue:       "Startup Park, Pune",
    image:       "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
  },
  {
    title:       "Space Exploration Meetup",
    description: "Join space enthusiasts, scientists, and engineers to discuss the latest in space technology, satellite systems, and future missions to Mars.",
    date:        "2025-10-25",
    venue:       "Science Museum, Chennai",
    image:       "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80",
  },
  {
    title:       "Web Development Conference",
    description: "A full-day conference featuring talks on modern web development — from HTML/CSS best practices to advanced JavaScript frameworks and DevOps.",
    date:        "2025-11-12",
    venue:       "Convention Centre, Delhi",
    image:       "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  },
];

async function seedEvents() {
  const count = await Event.countDocuments();
  if (count === 0) {
    await Event.insertMany(seedData);
    console.log("🌱 Events seeded successfully");
  } else {
    console.log(`ℹ️  Database already has ${count} events — skipping seed`);
  }
}

// ─── Event Routes ─────────────────────────────────────────────────────────────
// GET all events
app.get("/events", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events", error: err.message });
  }
});

// GET single event by ID
app.get("/events/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch event", error: err.message });
  }
});

// ─── Registration Routes ──────────────────────────────────────────────────────
// GET all registrations
app.get("/registrations", async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch registrations", error: err.message });
  }
});

// POST create a new registration
app.post("/registrations", async (req, res) => {
  try {
    const { name, email, phone, eventTitle } = req.body;
    if (!name || !email || !phone || !eventTitle) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const registration = new Registration({ name, email, phone, eventTitle });
    await registration.save();
    res.status(201).json({ message: "Registration successful!", registration });
  } catch (err) {
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
});

// DELETE a registration by ID
app.delete("/registrations/:id", async (req, res) => {
  try {
    const registration = await Registration.findByIdAndDelete(req.params.id);
    if (!registration) return res.status(404).json({ message: "Registration not found" });
    res.json({ message: "Registration deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete registration", error: err.message });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
