const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/event_platform")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

// Schema
const eventSchema = new mongoose.Schema({
  title: String,
  date: String,
  location: String,
  description: String,
});
const Event = mongoose.model("Event", eventSchema);

// Routes
app.post("/api/events", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: "Failed to save event" });
  }
});

app.get("/api/events", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Start server
const PORT = 4000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
